#!/usr/bin/env python
from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

with app.app_context():
    try:
        db.session.execute(text("DROP TABLE IF EXISTS psychologist_services"))
        db.session.commit()
        print("Dropped psychologist_services table")
    except Exception as e:
        print(f"Error dropping table: {e}")
        db.session.rollback()
    
    try:
        db.create_all()
        print("Recreated all tables")
    except Exception as e:
        print(f"Error creating tables: {e}")
        db.session.rollback()

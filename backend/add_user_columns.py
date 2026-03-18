#!/usr/bin/env python
from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

with app.app_context():
    try:
        db.session.execute(text("ALTER TABLE users ADD COLUMN specialization VARCHAR(255)"))
        print("Added specialization column")
    except Exception as e:
        print(f"specialization column: {e}")
    
    try:
        db.session.execute(text("ALTER TABLE users ADD COLUMN bio TEXT"))
        print("Added bio column")
    except Exception as e:
        print(f"bio column: {e}")
    
    try:
        db.session.execute(text("ALTER TABLE users ADD COLUMN is_active BOOLEAN DEFAULT 1"))
        print("Added is_active column")
    except Exception as e:
        print(f"is_active column: {e}")
    
    db.session.commit()
    print("Database columns updated successfully!")

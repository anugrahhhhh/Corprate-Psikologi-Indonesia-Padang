#!/usr/bin/env python
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))

from app import create_app
from app.extensions import db
from sqlalchemy import inspect, text

app = create_app()

with app.app_context():
    try:
        # Check articles table
        inspector = inspect(db.engine)
        columns = {col['name'] for col in inspector.get_columns('articles')}
        
        print("Current articles columns:", columns)
        
        # Add rejection_reason if missing
        if 'rejection_reason' not in columns:
            print("Adding rejection_reason column...")
            db.session.execute(text("ALTER TABLE articles ADD COLUMN rejection_reason TEXT"))
            db.session.commit()
            print("✓ rejection_reason added")
        else:
            print("✓ rejection_reason already exists")
        
        # Create tables if needed
        db.create_all()
        print("✓ DB schema synchronized")
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

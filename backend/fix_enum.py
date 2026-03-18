#!/usr/bin/env python
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))

from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

with app.app_context():
    try:
        print("Updating status enum in articles table...")
        
        db.session.execute(text("""
            ALTER TABLE articles 
            MODIFY COLUMN status 
            ENUM('draft', 'published', 'rejected') NOT NULL DEFAULT 'draft'
        """))
        
        db.session.commit()
        print("Success - status enum updated!")
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

#!/usr/bin/env python
"""Manual migration script to ensure database schema is up to date"""
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))

from app import create_app
from app.extensions import db
from app.models.emotion_log import EmotionLog

def upgrade_database():
    app = create_app()
    with app.app_context():
        try:
            db.create_all()
            print("Database tables created successfully!")
            
            tables = db.inspect(db.engine).get_table_names()
            if 'emotion_logs' in tables:
                print("emotion_logs table exists")
            else:
                print("emotion_logs table not found")
                
        except Exception as e:
            print(f"Error during migration: {str(e)}")
            return False
    return True

if __name__ == '__main__':
    success = upgrade_database()
    sys.exit(0 if success else 1)

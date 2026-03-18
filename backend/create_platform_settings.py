#!/usr/bin/env python
"""Create platform_settings table if it doesn't exist"""

import os
import sys

sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from app import create_app
from app.extensions import db
from app.models.landing import PlatformSettings

def create_tables():
    app = create_app()
    with app.app_context():
        try:
            # Create all tables
            db.create_all()
            print("✓ Database tables created successfully")
            
            # Check if PlatformSettings exists
            settings = PlatformSettings.query.first()
            if not settings:
                default_settings = PlatformSettings()
                db.session.add(default_settings)
                db.session.commit()
                print("✓ Default platform settings created")
            else:
                print("✓ Platform settings already exist")
                
        except Exception as e:
            print(f"✗ Error: {str(e)}")
            sys.exit(1)

if __name__ == '__main__':
    create_tables()

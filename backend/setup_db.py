#!/usr/bin/env python
"""Setup database with screening_answers table"""
import os
import sys

os.chdir(r'c:\Users\ASUS\Tugas Akhir\backend')
sys.path.insert(0, os.getcwd())

try:
    from app import create_app
    from app.extensions import db
    from app.models.emotion_log import EmotionLog
    
    print("🔧 Initializing Flask app...")
    app = create_app()
    
    with app.app_context():
        print("📦 Creating all database tables...")
        db.create_all()
        
        print("✅ Database tables created successfully!")
        
        inspector = db.inspect(db.engine)
        tables = inspector.get_table_names()
        
        print("\n📋 Checking required tables:")
        required_tables = ['emotion_logs', 'users', 'bookings']
        
        for table in required_tables:
            if table in tables:
                print(f"  ✅ {table}")
            else:
                print(f"  ❌ {table} NOT FOUND")
        
        print("\n✨ Database migration completed successfully!")
        
except Exception as e:
    print(f"❌ Error: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)

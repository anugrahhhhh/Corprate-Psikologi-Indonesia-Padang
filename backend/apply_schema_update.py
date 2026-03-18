#!/usr/bin/env python
"""
Script untuk apply schema updates untuk artikel rejection feature
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from app import create_app
from app.extensions import db
from sqlalchemy import inspect, text

def update_articles_table():
    """Update articles table dengan rejection_reason column dan enum"""
    app = create_app()
    
    with app.app_context():
        try:
            inspector = inspect(db.engine)
            columns = {col['name'] for col in inspector.get_columns('articles')}
            
            print("Current columns in articles table:")
            for col in inspector.get_columns('articles'):
                print(f"  - {col['name']}: {col['type']}")
            
            # Check if rejection_reason column exists
            if 'rejection_reason' not in columns:
                print("\n✓ Adding rejection_reason column...")
                db.session.execute(text("ALTER TABLE articles ADD COLUMN rejection_reason TEXT"))
                db.session.commit()
                print("✓ rejection_reason column added successfully!")
            else:
                print("\n✓ rejection_reason column already exists")
            
            # Check current status enum values
            print("\n✓ Checking status enum...")
            
            # For SQLite, we need to handle enum differently
            db_url = app.config.get('SQLALCHEMY_DATABASE_URI', '')
            if 'sqlite' in db_url:
                print("✓ Using SQLite - enum is just string type")
                print("✓ Status column type: " + str([col for col in inspector.get_columns('articles') if col['name'] == 'status'][0]['type']))
            else:
                # For PostgreSQL/MySQL
                try:
                    result = db.session.execute(text("SELECT column_type FROM information_schema.columns WHERE table_name='articles' AND column_name='status'")).fetchone()
                    if result:
                        print(f"✓ Status column type: {result[0]}")
                except Exception as e:
                    print(f"Note: Could not check status enum: {e}")
            
            print("\n✓ Schema update completed successfully!")
            print("\nNext steps:")
            print("1. Restart backend server")
            print("2. Test article rejection flow in PsikologArticles page")
            print("3. Admin should see rejected articles with feedback")
            
        except Exception as e:
            print(f"\n✗ Error updating schema: {e}")
            import traceback
            traceback.print_exc()
            return False
    
    return True

if __name__ == '__main__':
    success = update_articles_table()
    sys.exit(0 if success else 1)

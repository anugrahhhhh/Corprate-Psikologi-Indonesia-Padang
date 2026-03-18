#!/usr/bin/env python
"""
Apply clinical_notes table migration to MySQL database
"""
import os
from dotenv import load_dotenv
import pymysql

load_dotenv('backend/.env')

def apply_migration():
    db_url = os.getenv('DATABASE_URL')
    # Parse: mysql+pymysql://user:pass@host/dbname
    
    try:
        conn = pymysql.connect(
            host='localhost',
            user='root',
            password='',
            database='biro_psikologi'
        )
        cursor = conn.cursor()
        
        print("Creating clinical_notes table...")
        
        create_table_sql = """
        CREATE TABLE IF NOT EXISTS clinical_notes (
            id VARCHAR(36) PRIMARY KEY,
            booking_id VARCHAR(36) NOT NULL UNIQUE,
            psychologist_id VARCHAR(36) NOT NULL,
            user_id VARCHAR(36) NOT NULL,
            internal_note LONGTEXT,
            session_summary LONGTEXT,
            follow_up_plan LONGTEXT,
            status VARCHAR(50) NOT NULL DEFAULT 'ongoing',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            
            FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
            FOREIGN KEY (psychologist_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            
            INDEX idx_clinical_notes_booking_id (booking_id),
            INDEX idx_clinical_notes_psychologist_id (psychologist_id),
            INDEX idx_clinical_notes_user_id (user_id)
        )
        """
        
        cursor.execute(create_table_sql)
        conn.commit()
        print("[OK] clinical_notes table created successfully")
        
        # Check if the old columns exist in bookings table and drop them
        alter_table_sql = """
        ALTER TABLE bookings
        DROP COLUMN IF EXISTS clinical_notes_public,
        DROP COLUMN IF EXISTS clinical_notes_private
        """
        
        try:
            cursor.execute(alter_table_sql)
            conn.commit()
            print("[OK] Removed old clinical_notes columns from bookings table")
        except Exception as e:
            print(f"[WARN] Could not remove old columns (they may not exist): {e}")
        
        cursor.close()
        conn.close()
        print("\n[OK] Migration completed successfully!")
        return True
        
    except Exception as e:
        print(f"[ERROR] Error applying migration: {e}")
        return False

if __name__ == "__main__":
    success = apply_migration()
    exit(0 if success else 1)

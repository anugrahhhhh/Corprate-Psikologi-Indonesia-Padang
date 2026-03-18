import sys
import os

# Add the project root to python path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import create_app
from app.extensions import db
from app.models.booking import Booking

def migrate_status():
    app = create_app()
    with app.app_context():
        print("Starting migration: Refactoring Booking status...")
        
        # 1. Update 'pending' to 'pending_payment'
        bookings_to_update = Booking.query.filter_by(status='pending').all()
        count = 0
        for b in bookings_to_update:
            b.status = 'pending_payment'
            count += 1
            
        # 2. Update any other old status if necessary
        # (confirmed, finished, cancelled remain the same but we ensure consistency)
        
        db.session.commit()
        print(f"Migration successful! Updated {count} bookings from 'pending' to 'pending_payment'.")

if __name__ == "__main__":
    migrate_status()

from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            # Check midtrans_transaction_id
            result = conn.execute(text("SHOW COLUMNS FROM payments LIKE 'midtrans_transaction_id'"))
            if not result.fetchone():
                print("Adding midtrans_transaction_id column to payments...")
                conn.execute(text("ALTER TABLE payments ADD COLUMN midtrans_transaction_id VARCHAR(255) NULL"))
                conn.commit()
                print("Added midtrans_transaction_id.")
            else:
                print("midtrans_transaction_id already exists in payments.")
                
            # Check payment_method
            result = conn.execute(text("SHOW COLUMNS FROM payments LIKE 'payment_method'"))
            if not result.fetchone():
                print("Adding payment_method column to payments...")
                conn.execute(text("ALTER TABLE payments ADD COLUMN payment_method VARCHAR(100) NULL"))
                conn.commit()
                print("Added payment_method.")
            else:
                print("payment_method already exists in payments.")
    except Exception as e:
        print(f"Error: {str(e)}")

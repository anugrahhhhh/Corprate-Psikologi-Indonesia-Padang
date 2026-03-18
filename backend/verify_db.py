from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            db_name = conn.execute(text("SELECT DATABASE()")).fetchone()[0]
            print(f"Current Database: {db_name}")
            result = conn.execute(text("SHOW TABLES"))
            tables = [row[0] for row in result.fetchall()]
            print(f"Tables: {tables}")
            
            # Check alembic version
            result = conn.execute(text("SELECT version_num FROM alembic_version"))
            print(f"Alembic Version: {result.fetchone()[0]}")
            
            # Check column specifically
            result = conn.execute(text("DESCRIBE bookings"))
            print(f"DESCRIBE bookings: {result.fetchall()}")
    except Exception as e:
        print(f"Error: {str(e)}")

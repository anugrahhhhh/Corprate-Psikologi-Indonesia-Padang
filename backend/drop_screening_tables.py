from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

tables_to_drop = [
    'screening_answers',
    'screening_options',
    'screening_questions',
    'screening_interpretations',
    'screening_results',
    'screenings'
]

with app.app_context():
    # Disable foreign key checks to allow dropping tables in any order
    db.session.execute(text("SET FOREIGN_KEY_CHECKS = 0;"))
    
    for table in tables_to_drop:
        try:
            db.session.execute(text(f"DROP TABLE IF EXISTS {table};"))
            print(f"Dropped table: {table}")
        except Exception as e:
            print(f"Error dropping table {table}: {e}")
            
    # Re-enable foreign key checks
    db.session.execute(text("SET FOREIGN_KEY_CHECKS = 1;"))
    db.session.commit()
    print("Database cleanup completed.")

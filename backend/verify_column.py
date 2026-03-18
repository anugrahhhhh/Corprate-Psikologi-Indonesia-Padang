from app import create_app
from app.extensions import db
import sqlalchemy

app = create_app()

with app.app_context():
    result = db.session.execute(sqlalchemy.text('DESCRIBE users'))
    columns = [row[0] for row in result]
    print("Users table columns:")
    for col in columns:
        print(f"  - {col}")
    
    if 'conversation_state' in columns:
        print("\nSUCCESS: conversation_state column has been added")
    else:
        print("\nERROR: conversation_state column NOT found")

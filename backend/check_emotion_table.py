from app import create_app
from app.extensions import db
from sqlalchemy import inspect

app = create_app()
with app.app_context():
    inspector = inspect(db.engine)
    tables = inspector.get_table_names()
    print(f'Tables: {tables}')
    print(f'EmotionLog exists: {"emotion_logs" in tables}')

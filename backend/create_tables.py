from app import create_app
from app.extensions import db
from app.models.article import Article
from app.models.booking import Service, ServiceSchedule, Booking, Payment
from app.models.emotion_log import EmotionLog

app = create_app()
with app.app_context():
    try:
        db.create_all()
        print("Successfully created all tables.")
    except Exception as e:
        print(f"Error: {e}")

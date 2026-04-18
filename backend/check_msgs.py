from app import create_app
from app.models.chat_message import ChatMessage
import sys

app = create_app()
with app.app_context():
    msgs = ChatMessage.query.order_by(ChatMessage.created_at.desc()).limit(5).all()
    print("--- LAST 5 MESSAGES ---")
    for m in msgs:
        print(f"Message: {m.message}")
        print(f"Response: {m.response}")
        print(f"Level: {m.emotion_level}")
        print("-" * 20)

import uuid
from datetime import datetime
from app.extensions import db

class EmotionLog(db.Model):
    __tablename__ = 'emotion_logs'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=True)
    message_id = db.Column(db.String(36), nullable=True) # For future integration with a message table
    emotion_score = db.Column(db.Float, nullable=False)
    emotion_level = db.Column(db.Integer, nullable=False) # 0: none, 1: level_1, 2: level_2, 3: level_3, 4: level_4
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship('User', back_populates='emotion_logs')

    @staticmethod
    def map_risk_level_to_int(risk_level):
        mapping = {
            'none': 0,
            'level_1': 1,
            'level_2': 2,
            'level_3': 3,
            'level_4': 4
        }
        return mapping.get(risk_level, 0)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "message_id": self.message_id,
            "emotion_score": self.emotion_score,
            "emotion_level": self.emotion_level,
            "created_at": self.created_at.isoformat()
        }

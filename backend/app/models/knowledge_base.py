import uuid
from datetime import datetime
from app.extensions import db

class KnowledgeBase(db.Model):
    __tablename__ = 'knowledge_base'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    question_keywords = db.Column(db.String(500), nullable=False, index=True)
    answer_content = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(100), nullable=True)
    status = db.Column(db.Enum('draft', 'pending', 'published', 'rejected', 'validated', name='kb_status'), default='draft', nullable=False)
    high_risk = db.Column(db.Boolean, default=False)
    created_by = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    validated_by = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    creator = db.relationship('User', foreign_keys=[created_by])
    validator = db.relationship('User', foreign_keys=[validated_by])

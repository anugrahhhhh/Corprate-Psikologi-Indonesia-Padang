import uuid
from datetime import datetime
from app.extensions import db

class Article(db.Model):
    __tablename__ = 'articles'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = db.Column(db.String(255), nullable=False)
    slug = db.Column(db.String(255), unique=True, nullable=False)
    content = db.Column(db.Text, nullable=False)
    excerpt = db.Column(db.Text, nullable=False)
    reference = db.Column(db.Text, nullable=True)
    author_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=True)
    author_name = db.Column(db.String(100), nullable=False)
    validated_by = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=True)
    validated_at = db.Column(db.DateTime, nullable=True)
    source_url = db.Column(db.String(500), nullable=True)
    status = db.Column(db.String(50), default='draft', nullable=False)
    rejection_reason = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    author = db.relationship('User', foreign_keys=[author_id], backref='articles_authored')
    validator = db.relationship('User', foreign_keys=[validated_by], backref='articles_validated')

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "slug": self.slug,
            "content": self.content,
            "excerpt": self.excerpt,
            "reference": self.reference,
            "author_id": self.author_id,
            "author_name": self.author_name,
            "validated_by": self.validated_by,
            "validator_name": self.validator.full_name if self.validator else None,
            "validated_at": self.validated_at.isoformat() if self.validated_at else None,
            "source_url": self.source_url,
            "status": self.status,
            "rejection_reason": self.rejection_reason,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat()
        }

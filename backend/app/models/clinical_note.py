import uuid
from datetime import datetime
from app.extensions import db


class ClinicalNote(db.Model):
    __tablename__ = 'clinical_notes'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    booking_id = db.Column(db.String(36), db.ForeignKey('bookings.id', ondelete='CASCADE'), nullable=False, unique=True)
    psychologist_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    
    internal_note = db.Column(db.Text, nullable=True)
    session_summary = db.Column(db.Text, nullable=True)
    follow_up_plan = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(50), nullable=False, default='ongoing')
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationship defined in Booking model
    # booking = db.relationship('Booking', backref='clinical_note', lazy=True)
    psychologist = db.relationship('User', foreign_keys=[psychologist_id], back_populates='clinical_notes_as_psychologist', lazy=True)
    user = db.relationship('User', foreign_keys=[user_id], back_populates='clinical_notes_as_patient', lazy=True)
    
    def to_dict(self, include_private=False):
        data = {
            "id": self.id,
            "booking_id": self.booking_id,
            "psychologist_id": self.psychologist_id,
            "user_id": self.user_id,
            "session_summary": self.session_summary,
            "follow_up_plan": self.follow_up_plan,
            "status": self.status,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }
        
        if include_private:
            data["internal_note"] = self.internal_note
        
        return data

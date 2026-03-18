import uuid
from datetime import datetime
from app.extensions import db
import bcrypt

psychologist_services = db.Table('psychologist_services',
    db.Column('psychologist_id', db.String(36), db.ForeignKey('users.id'), primary_key=True, nullable=False),
    db.Column('service_id', db.String(36), db.ForeignKey('services.id'), primary_key=True, nullable=False)
)

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    username = db.Column(db.String(80), unique=True, nullable=False)
    full_name = db.Column(db.String(120), nullable=True)
    email = db.Column(db.String(120), unique=True, nullable=True)
    phone_number = db.Column(db.String(20), nullable=True)
    password_hash = db.Column(db.String(128), nullable=True)
    google_id = db.Column(db.String(128), unique=True, nullable=True)
    role = db.Column(db.Enum('admin', 'psikolog', 'user', name='user_roles'), nullable=False)
    profile_picture = db.Column(db.String(255), nullable=True)
    conversation_state = db.Column(db.String(50), default='normal_chat', nullable=True)
    specialization = db.Column(db.String(255), nullable=True)
    bio = db.Column(db.Text, nullable=True)
    is_active = db.Column(db.Boolean, default=True, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    services = db.relationship('Service', secondary=psychologist_services, backref='psychologists', lazy='joined')
    
    # Add relationships with cascade for clean deletion
    schedules = db.relationship('ServiceSchedule', backref='psychologist', lazy=True, cascade="all, delete-orphan", foreign_keys="ServiceSchedule.psychologist_id")
    # Bookings as a patient/user
    bookings = db.relationship('Booking', foreign_keys="Booking.user_id", back_populates='user', lazy=True, cascade="all, delete-orphan")
    
    # Clinical notes as a psychologist or as a patient
    clinical_notes_as_psychologist = db.relationship('ClinicalNote', foreign_keys="ClinicalNote.psychologist_id", back_populates='psychologist', lazy=True, cascade="all, delete-orphan")
    clinical_notes_as_patient = db.relationship('ClinicalNote', foreign_keys="ClinicalNote.user_id", back_populates='user', lazy=True, cascade="all, delete-orphan")
    
    # Emotion logs
    emotion_logs = db.relationship('EmotionLog', back_populates='user', lazy=True, cascade="all, delete-orphan")

    def set_password(self, password):
        if password:
            self.password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    def check_password(self, password):
        if not self.password_hash or not password:
            return False
        return bcrypt.checkpw(password.encode('utf-8'), self.password_hash.encode('utf-8'))

import uuid
from datetime import datetime
from app.extensions import db

class LandingSection(db.Model):
    __tablename__ = 'landing_sections'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    section_name = db.Column(db.String(50), unique=True, nullable=False) # hero, digital, biro, advantage, contact
    title = db.Column(db.String(255), nullable=False)
    subtitle = db.Column(db.Text, nullable=True)
    content = db.Column(db.Text, nullable=True)
    cta_text = db.Column(db.String(50), nullable=True)
    is_active = db.Column(db.Boolean, default=True)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class LandingService(db.Model):
    __tablename__ = 'landing_services'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    icon = db.Column(db.String(100), nullable=True) # Lucide icon name or image path
    category = db.Column(db.Enum('digital', 'biro', name='service_category'), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    order_number = db.Column(db.Integer, default=0)

class Advantage(db.Model):
    __tablename__ = 'advantages'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=True)
    icon = db.Column(db.String(100), nullable=True)
    is_active = db.Column(db.Boolean, default=True)
    order_number = db.Column(db.Integer, default=0)

class OperationalHour(db.Model):
    __tablename__ = 'operational_hours'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    day = db.Column(db.String(20), nullable=False) # Senin, Selasa, etc.
    open_time = db.Column(db.Time, nullable=True)
    close_time = db.Column(db.Time, nullable=True)
    note = db.Column(db.String(255), nullable=True) # e.g. "By Appointment"
    is_active = db.Column(db.Boolean, default=True)
    order_number = db.Column(db.Integer, default=0) # To sort from Mon-Sun

class PlatformSettings(db.Model):
    __tablename__ = 'platform_settings'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    platform_name = db.Column(db.String(255), nullable=False, default='CORPORATE PSIKOLOGI INDONESIA')
    contact_email = db.Column(db.String(255), nullable=False, default='admin@corporatepsikologi.id')
    theme = db.Column(db.String(50), nullable=False, default='blue')
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            "id": self.id,
            "platform_name": self.platform_name,
            "contact_email": self.contact_email,
            "theme": self.theme,
            "updated_at": self.updated_at.isoformat()
        }

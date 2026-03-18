import uuid
from datetime import datetime
from app.extensions import db

class Service(db.Model):
    __tablename__ = 'services'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=True)
    duration_minutes = db.Column(db.Integer, nullable=False, default=60)
    buffer_minutes = db.Column(db.Integer, nullable=False, default=15)
    price = db.Column(db.Float, nullable=False, default=0)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    bookings = db.relationship('Booking', backref='service', lazy=True, cascade="all, delete-orphan")

    def to_dict(self):
        def safe_iso(obj, is_time=False):
            if obj is None: return None
            if isinstance(obj, str): 
                # If it's a string, just return it. If we want to be very safe,
                # we could try to re-parse it but let's assume it's already ISO format.
                return obj
            if is_time and hasattr(obj, 'strftime'):
                return obj.strftime("%H:%M")
            if hasattr(obj, 'isoformat'):
                return obj.isoformat()
            return str(obj)

        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "duration_minutes": self.duration_minutes,
            "buffer_minutes": self.buffer_minutes,
            "price": self.price,
            "is_active": self.is_active,
            "created_at": safe_iso(self.created_at)
        }

class ServiceSchedule(db.Model):
    """Represents psychologist availability (Global per psychologist)"""
    __tablename__ = 'service_schedules'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    psychologist_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    day_of_week = db.Column(db.Enum('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu', name='days_of_week'), nullable=True)
    specific_date = db.Column(db.Date, nullable=True)
    start_time = db.Column(db.Time, nullable=False)
    end_time = db.Column(db.Time, nullable=False)
    
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    bookings = db.relationship('Booking', backref='schedule', lazy=True, cascade="all, delete-orphan")
    payments = db.relationship('Payment', backref='schedule', lazy=True, cascade="all, delete-orphan")
    break_times = db.relationship('BreakTime', backref='schedule', lazy=True, cascade="all, delete-orphan")

    def to_dict(self):
        def safe_iso(obj, is_time=False):
            if obj is None: return None
            if isinstance(obj, str): return obj
            if is_time and hasattr(obj, 'strftime'):
                return obj.strftime("%H:%M")
            if hasattr(obj, 'isoformat'):
                return obj.isoformat()
            return str(obj)

        return {
            "id": self.id,
            "psychologist_id": self.psychologist_id,
            "day_of_week": self.day_of_week,
            "specific_date": safe_iso(self.specific_date),
            "start_time": safe_iso(self.start_time, is_time=True),
            "end_time": safe_iso(self.end_time, is_time=True),
            "is_active": self.is_active,
            "created_at": safe_iso(self.created_at),
            "break_times": [b.to_dict() for b in self.break_times]
        }

class BreakTime(db.Model):
    __tablename__ = 'break_times'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    availability_id = db.Column(db.String(36), db.ForeignKey('service_schedules.id'), nullable=False)
    break_start = db.Column(db.Time, nullable=False)
    break_end = db.Column(db.Time, nullable=False)
    
    def to_dict(self):
        return {
            "id": self.id,
            "break_start": self.break_start.strftime("%H:%M"),
            "break_end": self.break_end.strftime("%H:%M")
        }

class Booking(db.Model):
    __tablename__ = 'bookings'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    schedule_id = db.Column(db.String(36), db.ForeignKey('service_schedules.id'), nullable=False)
    service_id = db.Column(db.String(36), db.ForeignKey('services.id'), nullable=False)
    
    total_price = db.Column(db.Float, nullable=False)
    dp_amount = db.Column(db.Float, nullable=False)
    remaining_amount = db.Column(db.Float, nullable=False)
    
    status = db.Column(db.String(100), default='pending_payment', nullable=False)
    midtrans_token = db.Column(db.String(255), nullable=True)
    midtrans_order_id = db.Column(db.String(100), nullable=True, unique=True)
    
    # Time-based booking fields
    booking_date = db.Column(db.Date, nullable=False)
    start_time = db.Column(db.Time, nullable=False)
    end_time = db.Column(db.Time, nullable=False)
    
    # Psychologist reference (Required)
    psychologist_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    clinical_notes_public = db.Column(db.Text, nullable=True)
    clinical_notes_private = db.Column(db.Text, nullable=True)
    
    cancellation_reason = db.Column(db.Text, nullable=True)
    dp_deadline = db.Column(db.DateTime, nullable=True)
    payment_deadline = db.Column(db.DateTime, nullable=True)
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    cancelled_at = db.Column(db.DateTime, nullable=True)
    completed_at = db.Column(db.DateTime, nullable=True)

    user = db.relationship('User', foreign_keys=[user_id], back_populates='bookings')
    payments = db.relationship('Payment', backref='booking', lazy=True, cascade="all, delete-orphan")
    clinical_notes = db.relationship('ClinicalNote', backref='booking_parent', lazy=True, uselist=False, cascade="all, delete-orphan")

    def to_dict(self, include_payments=False):
        from app.models.user import User
        schedule_dict = self.schedule.to_dict() if self.schedule else None
        psychologist_dict = None
        
        # Use psychologist_id directly from Booking
        if self.psychologist_id:
            psych = User.query.get(self.psychologist_id)
            if psych:
                psychologist_dict = {
                    "id": psych.id,
                    "username": psych.username,
                    "full_name": psych.full_name,
                    "profile_picture": psych.profile_picture
                }
        
        user_dict = None
        if self.user_id:
            user_obj = User.query.get(self.user_id)
            if user_obj:
                user_dict = {
                    "id": user_obj.id,
                    "username": user_obj.username,
                    "full_name": user_obj.full_name,
                    "email": user_obj.email,
                    "profile_picture": user_obj.profile_picture
                }
        
        # Helper to safely serialize date/time/datetime objects or strings
        def safe_iso(obj, is_time=False):
            if obj is None: return None
            if isinstance(obj, str): return obj
            if is_time and hasattr(obj, 'strftime'):
                return obj.strftime("%H:%M")
            if hasattr(obj, 'isoformat'):
                return obj.isoformat()
            return str(obj)

        data = {
            "id": self.id,
            "user_id": self.user_id,
            "user": user_dict,
            "service": self.service.to_dict() if self.service else None,
            "schedule": schedule_dict,
            "psychologist": psychologist_dict,
            "total_price": self.total_price,
            "dp_amount": self.dp_amount,
            "remaining_amount": self.remaining_amount,
            "status": self.status,
            "booking_date": safe_iso(self.booking_date),
            "start_time": safe_iso(self.start_time, is_time=True),
            "end_time": safe_iso(self.end_time, is_time=True),
            "midtrans_token": self.midtrans_token,
            "created_at": safe_iso(self.created_at),
            "cancelled_at": safe_iso(self.cancelled_at),
            "completed_at": safe_iso(self.completed_at),
            "dp_deadline": safe_iso(self.dp_deadline),
            "payment_deadline": safe_iso(self.payment_deadline),
            "has_note": self.clinical_notes is not None
        }
            
        if include_payments:
            data["payments"] = [p.to_dict() for p in self.payments]
        return data
    
    def get_payment_progress(self):
        payments = Payment.query.filter_by(booking_id=self.id, status='verified').all()
        total_paid = sum(p.amount for p in payments)
        return {
            "total_paid": total_paid,
            "remaining": max(0, self.total_price - total_paid),
            "is_fully_paid": total_paid >= self.total_price,
            "dp_paid": any(p.payment_type == 'dp' for p in payments),
            "final_paid": any(p.payment_type == 'final' for p in payments)
        }


class Payment(db.Model):
    __tablename__ = 'payments'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    booking_id = db.Column(db.String(36), db.ForeignKey('bookings.id', ondelete='CASCADE'), nullable=False)
    schedule_id = db.Column(db.String(36), db.ForeignKey('service_schedules.id', ondelete='CASCADE'), nullable=False)
    
    payment_type = db.Column(db.String(20), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), default='pending', nullable=False)
    
    midtrans_transaction_id = db.Column(db.String(255), nullable=True)
    payment_method = db.Column(db.String(100), nullable=True)
    
    proof_file_path = db.Column(db.String(255), nullable=True)
    verified_by = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=True)
    verification_notes = db.Column(db.Text, nullable=True)
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    verified_at = db.Column(db.DateTime, nullable=True)
    rejected_reason = db.Column(db.Text, nullable=True)

    admin = db.relationship('User', foreign_keys=[verified_by])

    def to_dict(self):
        def safe_iso(obj, is_time=False):
            if obj is None: return None
            if isinstance(obj, str): return obj
            if is_time and hasattr(obj, 'strftime'):
                return obj.strftime("%H:%M")
            if hasattr(obj, 'isoformat'):
                return obj.isoformat()
            return str(obj)

        return {
            "id": self.id,
            "booking_id": self.booking_id,
            "payment_type": self.payment_type,
            "amount": self.amount,
            "status": self.status,
            "proof_file_path": self.proof_file_path,
            "verification_notes": self.verification_notes,
            "created_at": safe_iso(self.created_at),
            "verified_at": safe_iso(self.verified_at),
            "rejected_reason": self.rejected_reason,
            "verified_by": self.admin.full_name if self.admin else None
        }

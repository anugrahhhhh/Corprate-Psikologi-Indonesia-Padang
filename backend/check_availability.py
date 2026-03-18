
from app import create_app
from app.models.user import User
from app.models.booking import Service, ServiceSchedule
from datetime import datetime

app = create_app()
with app.app_context():
    print("=== PSYCHOLOGISTS ===")
    psychologists = User.query.filter_by(role='psikolog').all()
    for p in psychologists:
        print(f"ID: {p.id}, Name: {p.full_name}, Services: {[s.id for s in p.services]}")
        
    print("\n=== SERVICE SCHEDULES ===")
    schedules = ServiceSchedule.query.all()
    for s in schedules:
        print(f"ID: {s.id}, Psikolog: {s.psychologist_id}, Day: {s.day_of_week}, Date: {s.specific_date}, Time: {s.start_time}-{s.end_time}, Active: {s.is_active}")
        
    print("\n=== ALL SERVICES ===")
    services = Service.query.all()
    for sv in services:
        print(f"ID: {sv.id}, Name: {sv.name}")

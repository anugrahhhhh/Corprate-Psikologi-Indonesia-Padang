
import sys
import os
sys.path.append(os.getcwd())
from app import create_app
from app.models.booking import Service, ServiceSchedule, Booking
from app.models.user import User
from app.extensions import db

app = create_app()
with app.app_context():
    service_id = "9078237b-7b56-417e-bf80-585059f4bc89"
    service = Service.query.get(service_id)
    if not service:
        print(f"Service {service_id} not found")
    else:
        print(f"Service: {service.name}")
        
    offering_psychologists = User.query.filter(
        User.role == 'psikolog',
        User.services.any(id=service_id)
    ).all()
    
    print(f"Offering psychologists: {[p.full_name for p in offering_psychologists]}")
    
    for p in offering_psychologists:
        schedules = ServiceSchedule.query.filter_by(psychologist_id=p.id).all()
        print(f"Schedules for {p.full_name}:")
        for s in schedules:
            print(f"  - Day: {s.day_of_week}, Date: {s.specific_date}, Time: {s.start_time}-{s.end_time}, Active: {s.is_active}")

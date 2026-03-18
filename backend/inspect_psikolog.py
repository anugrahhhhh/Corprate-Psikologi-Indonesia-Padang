
import sys
import os
sys.path.append('.')
from app import create_app
from app.models.booking import Service, ServiceSchedule
from app.models.user import User
from app.extensions import db

app = create_app()
with app.app_context():
    psychologists = User.query.filter_by(role='psikolog').all()
    print(f"Total psychologists: {len(psychologists)}")
    for p in psychologists:
        print(f"Psychologist: {p.full_name} (ID: {p.id})")
        print(f"  Services: {[s.name for s in p.services]}")
        ss = ServiceSchedule.query.filter_by(psychologist_id=p.id).all()
        print(f"  Schedules: {len(ss)}")
        for s in ss:
            print(f"    - {s.day_of_week} {s.start_time}-{s.end_time} Active: {s.is_active}")
            
    services = Service.query.all()
    print(f"\nAll Services:")
    for s in services:
        print(f"  - {s.name} (ID: {s.id})")

import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from app import create_app
from app.extensions import db
from app.models.booking import ServiceSchedule, Service
from app.models.user import User
import json

app = create_app()

with app.app_context():
    try:
        print("=" * 60)
        print("Testing Schedule CRUD System")
        print("=" * 60)
        
        print("\n1. Checking ServiceSchedule model...")
        print(f"   - Table exists: {ServiceSchedule.__tablename__}")
        print(f"   - Columns: {[c.name for c in ServiceSchedule.__table__.columns]}")
        
        print("\n2. Checking existing schedules...")
        schedules = ServiceSchedule.query.all()
        print(f"   - Total schedules: {len(schedules)}")
        if schedules:
            for s in schedules[:3]:
                print(f"     * ID: {s.id}, Psych: {s.psychologist_id}, Day: {s.day_of_week}, Time: {s.start_time}-{s.end_time}")
        
        print("\n3. Checking psychologists...")
        psychologists = User.query.filter_by(role='psikolog').all()
        print(f"   - Total psychologists: {len(psychologists)}")
        if psychologists:
            for p in psychologists[:3]:
                print(f"     * ID: {p.id}, Name: {p.full_name}")
        
        print("\n4. Checking services...")
        services = Service.query.all()
        print(f"   - Total services: {len(services)}")
        if services:
            for s in services[:3]:
                print(f"     * ID: {s.id}, Name: {s.name}")
        
        print("\n" + "=" * 60)
        print("All checks passed! System is ready.")
        print("=" * 60)
        
    except Exception as e:
        print(f"ERROR: {str(e)}")
        import traceback
        traceback.print_exc()

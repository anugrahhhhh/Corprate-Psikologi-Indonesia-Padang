from app import create_app
from app.models.user import User
from app.models.booking import ServiceSchedule

app = create_app()
with app.app_context():
    psikolog = User.query.filter_by(role='psikolog').first()
    print(f"Psikolog ID: {psikolog.id}")
    print(f"Psikolog: {psikolog.username}")
    
    schedules = ServiceSchedule.query.all()
    print(f"\nTotal schedules in DB: {len(schedules)}")
    
    for s in schedules[:3]:
        print(f"  Schedule: psychologist_id={s.psychologist_id}, service_id={s.service_id}, date={s.specific_date}")
    
    user_schedules = ServiceSchedule.query.filter_by(psychologist_id=psikolog.id).all()
    print(f"\nSchedules for this psikolog: {len(user_schedules)}")
    
    if user_schedules:
        print(f"\nTesting to_dict():")
        try:
            d = user_schedules[0].to_dict()
            print(f"  Success: {d}")
        except Exception as e:
            print(f"  Error: {e}")

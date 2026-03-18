from app import create_app
from app.extensions import db
from app.models.user import User
from app.models.booking import ServiceSchedule
from sqlalchemy import text

app = create_app()
with app.app_context():
    psikolog = User.query.filter_by(username="psikolog1").first()
    if not psikolog:
        print("psikolog1 not found")
        exit()
    
    print(f"Target psikolog ID: {psikolog.id}")
    
    db.session.execute(text(f"UPDATE service_schedules SET psychologist_id = '{psikolog.id}'"))
    db.session.commit()
    
    schedules = ServiceSchedule.query.all()
    print(f"Updated! Total schedules: {len(schedules)}")

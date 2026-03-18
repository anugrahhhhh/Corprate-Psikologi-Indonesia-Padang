
from app import create_app
from app.extensions import db
from app.models.booking import Service
from app.models.user import User

app = create_app()
with app.app_context():
    psikolog = User.query.filter_by(role='psikolog').first()
    if not psikolog:
        print("Psikolog not found.")
    else:
        services = Service.query.all()
        current_service_ids = [s.id for s in psikolog.services]
        added = 0
        for s in services:
            if s.id not in current_service_ids:
                psikolog.services.append(s)
                added += 1
        db.session.commit()
        print(f"Added {added} services to {psikolog.full_name}")

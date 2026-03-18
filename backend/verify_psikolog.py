from app import create_app
from app.models.user import User

app = create_app()
with app.app_context():
    psikolog = User.query.filter_by(username="psikolog1").first()
    
    if psikolog:
        print(f"Found psikolog1: {psikolog.id}")
        print(f"Full name: {psikolog.full_name}")
        print(f"Role: {psikolog.role}")
        print(f"Email: {psikolog.email}")
        print(f"Password hash exists: {bool(psikolog.password_hash)}")
        
        print("\nTesting password 'psikolog123':")
        result = psikolog.check_password("psikolog123")
        print(f"  Result: {result}")
        
        if not result:
            print("\nTrying to set correct password...")
            psikolog.set_password("psikolog123")
            from app.extensions import db
            db.session.commit()
            print("Password updated!")
    else:
        print("psikolog1 not found!")
        print("\nAll users:")
        users = User.query.all()
        for u in users:
            print(f"  - {u.username} ({u.role})")

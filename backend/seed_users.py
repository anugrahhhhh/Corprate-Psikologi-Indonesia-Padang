from app import create_app
from app.extensions import db
from app.models.user import User

def seed_users():
    app = create_app()
    with app.app_context():
        from sqlalchemy import text
        db.session.execute(text("DELETE FROM users WHERE username IN ('admin', 'psikolog123', 'psikolog1')"))
        db.session.commit()

        admin = User(
            username="admin",
            email="admin@copin.id",
            full_name="Administrator COPIN",
            role="admin"
        )
        admin.set_password("admin123")
        db.session.add(admin)
        
        psikolog = User(
            username="psikolog1",
            email="psikolog@copin.id",
            full_name="Dr. Budi Psikolog",
            role="psikolog"
        )
        psikolog.set_password("psikolog123")
        db.session.add(psikolog)
        
        db.session.commit()
        print("Users seeded successfully!")

if __name__ == "__main__":
    seed_users()

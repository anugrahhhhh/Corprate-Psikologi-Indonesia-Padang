from app import create_app
from app.models.user import User

app = create_app()
with app.app_context():
    psikolog_users = User.query.filter_by(role='psikolog').all()
    print(f"Total Psikolog users: {len(psikolog_users)}")
    for u in psikolog_users:
        print(f"  - {u.username} ({u.id})")
    
    all_users = User.query.all()
    print(f"\nAll users ({len(all_users)}):")
    for u in all_users:
        print(f"  - {u.username}: {u.role} ({u.id})")

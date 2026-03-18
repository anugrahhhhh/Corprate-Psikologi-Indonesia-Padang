from app import create_app
from app.extensions import db
from app.models.user import User

app = create_app()
with app.app_context():
    admin = User.query.filter_by(username='admin').first()
    if admin:
        print(f'Admin user exists: {admin.email}')
    else:
        print('Creating admin user...')
        admin = User(username='admin', email='admin@example.com', full_name='Administrator', role='admin')
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()
        print('Admin user created successfully')

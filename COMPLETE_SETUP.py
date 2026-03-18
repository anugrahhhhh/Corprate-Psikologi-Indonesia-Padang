#!/usr/bin/env python3
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

from app import create_app
from app.extensions import db
from app.models.user import User

print('=' * 60)
print('PLATFORM SETUP VERIFICATION')
print('=' * 60)

app = create_app()

with app.app_context():
    print('\n1. DATABASE CONNECTION')
    print(f'   Database URI: {app.config.get("SQLALCHEMY_DATABASE_URI")}')
    try:
        db.session.execute('SELECT 1')
        print('   Status: OK')
    except Exception as e:
        print(f'   Status: ERROR - {e}')

    print('\n2. ADMIN USER CHECK')
    admin = User.query.filter_by(username='admin').first()
    if admin:
        print(f'   Admin exists: YES')
        print(f'   Email: {admin.email}')
        print(f'   Role: {admin.role}')
    else:
        print('   Admin exists: NO - Creating admin user...')
        admin = User(
            username='admin',
            email='admin@example.com',
            full_name='Administrator',
            role='admin'
        )
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()
        print('   Admin created: YES')

    print('\n3. TEST USER CHECK')
    test_user = User.query.filter_by(username='testuser').first()
    if test_user:
        print(f'   Test user exists: YES')
    else:
        print('   Test user exists: NO')

    print('\n4. DATABASE TABLES')
    tables = db.inspect(db.engine).get_table_names()
    print(f'   Tables found: {len(tables)}')
    for table in sorted(tables)[:10]:
        print(f'     - {table}')
    if len(tables) > 10:
        print(f'     ... and {len(tables) - 10} more')

print('\n' + '=' * 60)
print('SETUP VERIFICATION COMPLETE')
print('=' * 60)
print('\nBACKEND SERVER: python run.py')
print('FRONTEND SERVER: npm run dev (in frontend directory)')
print('\n' + '=' * 60)

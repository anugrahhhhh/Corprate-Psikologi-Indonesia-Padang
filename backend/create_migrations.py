#!/usr/bin/env python
"""
Script to initialize Flask-Migrate for the project
"""
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from app import create_app
from app.extensions import db, migrate

def init_migrations():
    app = create_app()
    migrate.init_app(app, db)
    
    with app.app_context():
        migrations_dir = Path(__file__).parent / 'migrations'
        if migrations_dir.exists():
            print(f"✓ Migrations folder already exists at {migrations_dir}")
        else:
            print(f"✓ Migrations will be created at {migrations_dir}")
        
        print("\nFlask-Migrate is properly configured!")
        print("\nTo create migrations:")
        print("  python -m flask db migrate -m 'Initial migration'")
        print("\nTo apply migrations:")
        print("  python -m flask db upgrade")

if __name__ == '__main__':
    try:
        init_migrations()
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)

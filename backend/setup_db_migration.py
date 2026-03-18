#!/usr/bin/env python
"""
Simple script to setup Flask-Migrate for the project
This handles path issues and creates necessary migration infrastructure
"""
import os
import sys
import shutil
from pathlib import Path

backend_dir = Path(__file__).parent
os.chdir(backend_dir)
sys.path.insert(0, str(backend_dir))

def ensure_migrations_init():
    """Initialize Flask-Migrate by creating the migrations directory structure"""
    migrations_dir = backend_dir / "migrations"
    versions_dir = migrations_dir / "versions"
    
    os.environ['FLASK_APP'] = 'run.py'
    os.environ['FLASK_ENV'] = 'development'
    
    from app import create_app
    from app.extensions import db, migrate
    from alembic.config import Config
    from alembic import command
    
    app = create_app()
    
    with app.app_context():
        if not migrations_dir.exists():
            print(f"Creating migrations structure at {migrations_dir}...")
            command.init(Config(), str(migrations_dir))
            print("✓ Migrations directory initialized")
        else:
            print(f"✓ Migrations directory already exists at {migrations_dir}")
        
        print("\nNow run these commands:")
        print("  flask db migrate -m 'Initial migration'")
        print("  flask db upgrade")

if __name__ == "__main__":
    try:
        ensure_migrations_init()
        print("\n✓ Flask-Migrate setup completed successfully!")
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc()
        sys.exit(1)

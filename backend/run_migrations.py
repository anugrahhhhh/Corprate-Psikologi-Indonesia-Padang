#!/usr/bin/env python
"""
Script to initialize and manage Flask-Migrate
Run with: python run_migrations.py init
          python run_migrations.py migrate
          python run_migrations.py upgrade
"""
import os
import sys
from pathlib import Path

os.chdir(Path(__file__).parent)
sys.path.insert(0, str(Path(__file__).parent))

from app import create_app
from app.extensions import db, migrate
from flask.cli import main

if __name__ == "__main__":
    app = create_app()
    
    if len(sys.argv) > 1 and sys.argv[1] == "init":
        print("Creating migrations directory...")
        from flask_migrate import Migrate
        os.environ['FLASK_APP'] = 'run.py'
        os.environ['FLASK_ENV'] = 'development'
        with app.app_context():
            Migrate(app, db)
        print("✓ Migrations initialized!")
    else:
        with app.app_context():
            sys.argv[0] = "flask"
            main()

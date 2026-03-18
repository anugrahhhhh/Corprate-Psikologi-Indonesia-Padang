import os
import sys
from app import create_app
from app.extensions import db, migrate

app = create_app()

with app.app_context():
    migrate.init_app(app, db)
    print("Flask-Migrate initialized successfully!")

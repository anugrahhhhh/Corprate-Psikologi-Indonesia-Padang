#!/usr/bin/env python
"""Initialize database and create tables"""

import os
import sys
from pathlib import Path

backend_dir = Path(__file__).parent / "backend"
os.chdir(backend_dir)
sys.path.insert(0, str(backend_dir))

from app import create_app
from app.extensions import db

app = create_app()

with app.app_context():
    try:
        db.create_all()
        print("[OK] Database tables created successfully")
    except Exception as e:
        print(f"[ERROR] Error creating tables: {str(e)}")
        import traceback
        traceback.print_exc()
        sys.exit(1)

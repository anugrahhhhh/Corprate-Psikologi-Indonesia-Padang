import os
import sys
from pathlib import Path

backend = Path(__file__).parent
os.chdir(backend)
sys.path.insert(0, str(backend))

from app import create_app
from app.extensions import db, migrate

app = create_app()
migrate.init_app(app, db)

migrations_path = backend / "migrations"
versions_path = migrations_path / "versions"

migrations_path.mkdir(exist_ok=True)
versions_path.mkdir(exist_ok=True)

print("Migrations folder created/exists")
print(f"Path: {migrations_path}")
print("Done")

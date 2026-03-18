# Flask-Migrate Setup Guide

## Overview
The backend now uses **Flask-Migrate** with **Alembic** for database schema management instead of `db.create_all()`.

## Directory Structure
```
backend/
├── migrations/              # Migration directory
│   ├── __init__.py
│   ├── env.py              # Alembic environment configuration
│   ├── script.py.mako      # Migration template
│   └── versions/           # Migration files
│       └── 001_initial_migration.py
├── alembic.ini             # Alembic configuration
└── run.py                  # Updated to use migrations
```

## Initial Setup (Already Completed)
✓ Flask-Migrate initialized
✓ Alembic configuration created
✓ Initial migration generated based on current models
✓ `db.create_all()` removed from `run.py`

## Usage

### 1. Create New Migrations
When you modify models (add/remove columns), create a new migration:

```bash
cd backend
flask db migrate -m "Description of changes"
```

This will auto-detect model changes and generate a migration file in `migrations/versions/`.

### 2. Apply Migrations to Database
To apply pending migrations to your database:

```bash
cd backend
flask db upgrade
```

### 3. Rollback Migrations
To rollback the last migration:

```bash
cd backend
flask db downgrade
```

### 4. View Migration History
To see all applied migrations:

```bash
cd backend
flask db history
```

### 5. Initialize on a Fresh Database
For a new database, apply all migrations:

```bash
cd backend
flask db upgrade
```

## Environment Setup
Before running migrations, ensure:

1. **Database Connection**: `.env` file must have valid `DATABASE_URL`
   ```
   DATABASE_URL=mysql+pymysql://user:password@localhost/biro_psikologi
   ```

2. **Database Service**: MySQL/PostgreSQL must be running

3. **Python Environment**: All dependencies installed
   ```bash
   pip install -r requirements.txt
   ```

## Important Notes

- **Models stay unchanged**: All existing models in `app/models/` remain the same
- **JWT & RBAC intact**: Authentication and role-based access control work as before
- **Manual migrations**: If auto-detection fails, manually edit migration files in `versions/`
- **Version control**: Migration files should be committed to git for team collaboration

## Troubleshooting

### Database connection error
- Ensure MySQL/PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Verify database exists and user has permissions

### Migration conflicts
- Review migration files in `migrations/versions/`
- Resolve conflicts manually if needed
- Test with `flask db migrate --autogenerate`

### Need to reset
If something goes wrong:
1. Backup your database
2. Run `flask db downgrade` to rollback
3. Fix models and create new migration
4. Run `flask db upgrade` to apply

## References
- [Flask-Migrate Documentation](https://flask-migrate.readthedocs.io/)
- [Alembic Documentation](https://alembic.sqlalchemy.org/)
- [SQLAlchemy ORM Tutorial](https://docs.sqlalchemy.org/en/20/orm/quickstart.html)

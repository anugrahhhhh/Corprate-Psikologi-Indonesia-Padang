"""Drop foreign key from screening_results.screening_id to support hardcoded instrument codes

Revision ID: 004
Revises: 003
Create Date: 2026-02-22

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '004'
down_revision = '003'
branch_labels = None
depends_on = None


def upgrade():
    # Drop foreign key constraint from screening_results.screening_id
    # This allows screening_id to store hardcoded instrument codes (e.g., 'phq9', 'gad7') instead of UUIDs
    try:
        op.drop_constraint('screening_results_ibfk_2', 'screening_results', type_='foreignkey')
    except:
        pass
    
    try:
        op.drop_constraint('screening_results_screening_id_fkey', 'screening_results', type_='foreignkey')
    except:
        pass


def downgrade():
    # Re-add foreign key constraint if needed
    try:
        op.create_foreign_key(
            'screening_results_screening_id_fkey',
            'screening_results',
            'screenings',
            ['screening_id'],
            ['id']
        )
    except:
        pass

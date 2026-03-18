"""Add conversation_state column to users table

Revision ID: 002
Revises: 001
Create Date: 2026-02-21

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '002'
down_revision = '001'
branch_labels = None
depends_on = None


def upgrade():
    op.add_column('users',
        sa.Column('conversation_state', sa.String(50), server_default='normal_chat', nullable=True)
    )


def downgrade():
    op.drop_column('users', 'conversation_state')

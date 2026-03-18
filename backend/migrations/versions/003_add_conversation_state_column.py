"""Add conversation_state column to users table

Revision ID: 003
Revises: 002
Create Date: 2026-02-21

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '003'
down_revision = '002'
branch_labels = None
depends_on = None


def upgrade():
    op.add_column('users',
        sa.Column('conversation_state', sa.String(50), server_default='normal_chat', nullable=True)
    )


def downgrade():
    op.drop_column('users', 'conversation_state')

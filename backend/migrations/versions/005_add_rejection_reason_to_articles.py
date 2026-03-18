"""Add rejection_reason to articles and update status enum

Revision ID: 005
Revises: 004
Create Date: 2026-02-22

"""
from alembic import op
import sqlalchemy as sa


revision = '005'
down_revision = '004'
branch_labels = None
depends_on = None


def upgrade():
    try:
        op.add_column('articles', sa.Column('rejection_reason', sa.Text, nullable=True))
    except Exception as e:
        print(f"Note: rejection_reason column might already exist: {e}")
    
    try:
        op.alter_column('articles', 'status',
                       existing_type=sa.Enum('draft', 'published', name='article_status'),
                       type_=sa.Enum('draft', 'published', 'rejected', name='article_status'),
                       existing_nullable=False)
    except Exception as e:
        print(f"Note: status enum might already be updated: {e}")


def downgrade():
    try:
        op.drop_column('articles', 'rejection_reason')
    except Exception as e:
        print(f"Note: rejection_reason column might not exist: {e}")
    
    try:
        op.alter_column('articles', 'status',
                       existing_type=sa.Enum('draft', 'published', 'rejected', name='article_status'),
                       type_=sa.Enum('draft', 'published', name='article_status'),
                       existing_nullable=False)
    except Exception as e:
        print(f"Note: status enum might have issues: {e}")

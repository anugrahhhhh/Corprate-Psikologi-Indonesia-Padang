"""Create clinical_notes table

Revision ID: 007
Revises: 006
Create Date: 2026-02-23 14:30:00.000000

"""
from alembic import op
import sqlalchemy as sa


def upgrade():
    op.create_table(
        'clinical_notes',
        sa.Column('id', sa.String(36), primary_key=True, default=lambda: str(__import__('uuid').uuid4())),
        sa.Column('booking_id', sa.String(36), sa.ForeignKey('bookings.id'), nullable=False, unique=True),
        sa.Column('psychologist_id', sa.String(36), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('user_id', sa.String(36), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('internal_note', sa.Text, nullable=True),
        sa.Column('session_summary', sa.Text, nullable=True),
        sa.Column('follow_up_plan', sa.Text, nullable=True),
        sa.Column('status', sa.String(50), nullable=False, default='ongoing'),
        sa.Column('created_at', sa.DateTime, nullable=False, default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime, nullable=False, default=sa.func.now(), onupdate=sa.func.now()),
    )
    op.create_index('idx_clinical_notes_booking_id', 'clinical_notes', ['booking_id'])
    op.create_index('idx_clinical_notes_psychologist_id', 'clinical_notes', ['psychologist_id'])
    op.create_index('idx_clinical_notes_user_id', 'clinical_notes', ['user_id'])


def downgrade():
    op.drop_index('idx_clinical_notes_user_id', table_name='clinical_notes')
    op.drop_index('idx_clinical_notes_psychologist_id', table_name='clinical_notes')
    op.drop_index('idx_clinical_notes_booking_id', table_name='clinical_notes')
    op.drop_table('clinical_notes')

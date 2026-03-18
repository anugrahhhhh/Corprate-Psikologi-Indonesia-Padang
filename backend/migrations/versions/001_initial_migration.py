"""Initial migration - Create all tables from models

Revision ID: 001
Revises: 
Create Date: 2026-02-21

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    # Create user_roles enum type for PostgreSQL/MySQL
    try:
        op.execute("ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(50)")
    except:
        pass
    
    # Create users table
    op.create_table('users',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('username', sa.String(80), nullable=False),
        sa.Column('full_name', sa.String(120)),
        sa.Column('email', sa.String(120)),
        sa.Column('phone_number', sa.String(20)),
        sa.Column('password_hash', sa.String(128)),
        sa.Column('google_id', sa.String(128)),
        sa.Column('role', sa.String(50), nullable=False),
        sa.Column('profile_picture', sa.String(255)),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('username'),
        sa.UniqueConstraint('email'),
        sa.UniqueConstraint('google_id')
    )

    # Create services table
    op.create_table('services',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('description', sa.Text),
        sa.Column('duration_minutes', sa.Integer, server_default='60'),
        sa.Column('price', sa.Float, server_default='0'),
        sa.Column('is_active', sa.Boolean, server_default='1'),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id')
    )

    # Create service_schedules table
    op.create_table('service_schedules',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('psychologist_id', sa.String(36), nullable=False),
        sa.Column('service_id', sa.String(36), nullable=False),
        sa.Column('day_of_week', sa.String(50)),
        sa.Column('specific_date', sa.Date),
        sa.Column('start_time', sa.Time, nullable=False),
        sa.Column('end_time', sa.Time, nullable=False),
        sa.Column('max_slots', sa.Integer, server_default='1'),
        sa.Column('is_active', sa.Boolean, server_default='1'),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['psychologist_id'], ['users.id']),
        sa.ForeignKeyConstraint(['service_id'], ['services.id'])
    )

    # Create bookings table
    op.create_table('bookings',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('user_id', sa.String(36), nullable=False),
        sa.Column('schedule_id', sa.String(36), nullable=False),
        sa.Column('service_id', sa.String(36), nullable=False),
        sa.Column('total_price', sa.Float, nullable=False),
        sa.Column('dp_amount', sa.Float, nullable=False),
        sa.Column('remaining_amount', sa.Float, nullable=False),
        sa.Column('status', sa.String(50), server_default='pending_payment'),
        sa.Column('cancellation_reason', sa.Text),
        sa.Column('dp_deadline', sa.DateTime),
        sa.Column('payment_deadline', sa.DateTime),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.Column('cancelled_at', sa.DateTime),
        sa.Column('completed_at', sa.DateTime),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        sa.ForeignKeyConstraint(['schedule_id'], ['service_schedules.id']),
        sa.ForeignKeyConstraint(['service_id'], ['services.id'])
    )

    # Create payments table
    op.create_table('payments',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('booking_id', sa.String(36), nullable=False),
        sa.Column('schedule_id', sa.String(36), nullable=False),
        sa.Column('payment_type', sa.String(20), nullable=False),
        sa.Column('amount', sa.Float, nullable=False),
        sa.Column('status', sa.String(50), server_default='pending'),
        sa.Column('proof_file_path', sa.String(255)),
        sa.Column('verified_by', sa.String(36)),
        sa.Column('verification_notes', sa.Text),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.Column('verified_at', sa.DateTime),
        sa.Column('rejected_reason', sa.Text),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['booking_id'], ['bookings.id']),
        sa.ForeignKeyConstraint(['schedule_id'], ['service_schedules.id']),
        sa.ForeignKeyConstraint(['verified_by'], ['users.id'])
    )

    # Create screenings table
    op.create_table('screenings',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text),
        sa.Column('created_by', sa.String(36), nullable=False),
        sa.Column('is_active', sa.Boolean, server_default='0'),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['created_by'], ['users.id'])
    )

    # Create screening_questions table
    op.create_table('screening_questions',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('screening_id', sa.String(36), nullable=False),
        sa.Column('question_text', sa.Text, nullable=False),
        sa.Column('order_number', sa.Integer, server_default='0'),
        sa.Column('is_active', sa.Boolean, server_default='1'),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['screening_id'], ['screenings.id'])
    )

    # Create screening_options table
    op.create_table('screening_options',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('question_id', sa.String(36), nullable=False),
        sa.Column('option_text', sa.String(255), nullable=False),
        sa.Column('score_value', sa.Integer, nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['question_id'], ['screening_questions.id'])
    )

    # Create screening_interpretations table
    op.create_table('screening_interpretations',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('screening_id', sa.String(36), nullable=False),
        sa.Column('min_score', sa.Integer, nullable=False),
        sa.Column('max_score', sa.Integer, nullable=False),
        sa.Column('category_label', sa.String(100), nullable=False),
        sa.Column('description', sa.Text),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['screening_id'], ['screenings.id'])
    )

    # Create screening_results table
    op.create_table('screening_results',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('user_id', sa.String(36), nullable=False),
        sa.Column('screening_id', sa.String(36), nullable=False),
        sa.Column('total_score', sa.Integer, nullable=False),
        sa.Column('category_result', sa.String(100), nullable=False),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        sa.ForeignKeyConstraint(['screening_id'], ['screenings.id'])
    )

    # Create articles table (assuming it exists)
    op.create_table('articles',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('slug', sa.String(255), nullable=False),
        sa.Column('content', sa.Text),
        sa.Column('author_id', sa.String(36)),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('slug'),
        sa.ForeignKeyConstraint(['author_id'], ['users.id'])
    )

    # Create faqs table
    op.create_table('faqs',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('question', sa.String(255), nullable=False),
        sa.Column('answer', sa.Text),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id')
    )

    # Create knowledge_bases table
    op.create_table('knowledge_bases',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('content', sa.Text),
        sa.Column('category', sa.String(100)),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id')
    )

    # Create landings table
    op.create_table('landings',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('section', sa.String(100), nullable=False),
        sa.Column('title', sa.String(255)),
        sa.Column('description', sa.Text),
        sa.Column('image_url', sa.String(500)),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
        sa.PrimaryKeyConstraint('id')
    )

    # Create psychologist_services association table
    op.create_table('psychologist_services',
        sa.Column('id', sa.String(36), nullable=False),
        sa.Column('psychologist_id', sa.String(36), nullable=False),
        sa.Column('service_id', sa.String(36), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['psychologist_id'], ['users.id']),
        sa.ForeignKeyConstraint(['service_id'], ['services.id'])
    )


def downgrade():
    op.drop_table('psychologist_services')
    op.drop_table('landings')
    op.drop_table('knowledge_bases')
    op.drop_table('faqs')
    op.drop_table('articles')
    op.drop_table('screening_results')
    op.drop_table('screening_interpretations')
    op.drop_table('screening_options')
    op.drop_table('screening_questions')
    op.drop_table('screenings')
    op.drop_table('payments')
    op.drop_table('bookings')
    op.drop_table('service_schedules')
    op.drop_table('services')
    op.drop_table('users')

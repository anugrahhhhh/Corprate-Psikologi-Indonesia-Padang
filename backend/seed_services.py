from app import create_app
from app.extensions import db
from app.models.booking import Service, ServiceSchedule
from app.models.user import User
from datetime import datetime, timedelta

def seed_services():
    app = create_app()
    with app.app_context():
        psikolog = User.query.filter_by(role='psikolog').first()
        if not psikolog:
            print("Psikolog not found. Please seed users first.")
            return

        from sqlalchemy import text
        db.session.execute(text("DELETE FROM psychologist_services"))
        db.session.execute(text("DELETE FROM service_schedules"))
        db.session.execute(text("DELETE FROM services"))
        db.session.commit()

        services_data = [
            {
                'name': 'Layanan Konseling & Coaching',
                'description': 'Sesi konseling dan coaching profesional untuk pengembangan diri dan penyelesaian masalah pribadi',
                'duration_minutes': 60,
                'price': 500000
            },
            {
                'name': 'Training',
                'description': 'Program pelatihan untuk individu atau organisasi dalam berbagai topik pengembangan SDM',
                'duration_minutes': 120,
                'price': 1500000
            },
            {
                'name': 'Psikotes & Assessment',
                'description': 'Tes psikologi komprehensif dan assessment untuk seleksi, pengembangan, atau diagnostik',
                'duration_minutes': 90,
                'price': 800000
            },
            {
                'name': 'Administrasi & Manajemen',
                'description': 'Layanan administrasi dan manajemen program psikologi untuk organisasi',
                'duration_minutes': 60,
                'price': 600000
            },
            {
                'name': 'Edukasi & Sosialisasi',
                'description': 'Program edukasi dan sosialisasi kesehatan mental untuk komunitas dan institusi',
                'duration_minutes': 90,
                'price': 400000
            }
        ]

        services = []
        for data in services_data:
            service = Service(
                name=data['name'],
                description=data['description'],
                duration_minutes=data['duration_minutes'],
                price=data['price'],
                is_active=True
            )
            db.session.add(service)
            services.append(service)
        
        db.session.commit()
        print(f"[OK] {len(services)} services created!")

        schedules = []
        # Create global availability for the psychologist
        days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
        for day in days:
            schedule = ServiceSchedule(
                psychologist_id=psikolog.id,
                day_of_week=day,
                start_time=datetime.strptime('09:00', '%H:%M').time(),
                end_time=datetime.strptime('17:00', '%H:%M').time(),
                is_active=True
            )
            db.session.add(schedule)
            schedules.append(schedule)
            
        # Link psychologist to all services
        for s in services:
            psikolog.services.append(s)
        
        db.session.commit()
        print(f"[OK] {len(schedules)} global schedules created!")
        print(f"[OK] Psychologist linked to {len(services)} services!")

if __name__ == "__main__":
    seed_services()

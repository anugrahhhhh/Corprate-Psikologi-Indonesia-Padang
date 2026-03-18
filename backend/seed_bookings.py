from app import create_app
from app.extensions import db
from app.models.booking import Service, Psychologist
import uuid

def seed_bookings():
    app = create_app()
    with app.app_context():
        # Correctly import models to avoid registry issues
        from app.models.booking import Service, Psychologist, Booking, PsychologistSchedule, psychologist_services
        
        # Clear existing (order matters for foreign keys)
        Booking.query.delete()
        PsychologistSchedule.query.delete()
        
        # Clear association table
        db.session.execute(psychologist_services.delete())
        
        # Clear main models
        Psychologist.query.delete()
        Service.query.delete()

        # 1. Services as requested
        services_data = [
            {
                "name": "Layanan Konseling & Coaching",
                "description": "Sesi tatap muka pribadi atau coaching profesional dengan psikolog berpengalaman."
            },
            {
                "name": "Training",
                "description": "Program pelatihan pengembangan diri, kepemimpinan, dan soft skills untuk individu maupun organisasi."
            },
            {
                "name": "Psikotes & Assesment",
                "description": "Evaluasi psikologis komprehensif untuk rekrutmen, minat bakat, dan pemetaan potensi diri."
            },
            {
                "name": "Administrasi & Manajemen",
                "description": "Layanan tata kelola SDM, audit psikologi, dan sistem manajemen keorganisasian."
            },
            {
                "name": "Edukasi & Sosialisasi",
                "description": "Seminar, workshop, dan kampanye kesadaran kesehatan mental untuk masyarakat luas."
            }
        ]

        services = []
        for s in services_data:
            service = Service(
                name=s['name'],
                description=s['description'],
                is_active=True
            )
            db.session.add(service)
            services.append(service)
        
        db.session.flush()

        # 2. Add some sample psychologists
        psy1 = Psychologist(
            name="Psikolog Profesional A, M.Psi",
            specialization="Konseling Klinis & Coaching",
            is_active=True
        )
        psy1.services = [services[0], services[4]]

        psy2 = Psychologist(
            name="Psikolog Profesional B, M.Psi",
            specialization="Industri & Organisasi",
            is_active=True
        )
        psy2.services = [services[1], services[2], services[3]]

        db.session.add(psy1)
        db.session.add(psy2)
        
        db.session.commit()
        print("Booking services and psychologists seeded successfully!")

if __name__ == "__main__":
    seed_bookings()

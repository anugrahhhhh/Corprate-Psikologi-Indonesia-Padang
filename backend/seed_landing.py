from app import create_app
from app.extensions import db
from app.models.landing import LandingSection, LandingService, Advantage, OperationalHour
import uuid

def seed_landing():
    app = create_app()
    with app.app_context():
        # Clear existing
        LandingSection.query.delete()
        LandingService.query.delete()
        Advantage.query.delete()
        OperationalHour.query.delete()

        # 1. Sections
        sections = [
            LandingSection(
                section_name="hero",
                title="Layanan Psikologi Profesional & Digital",
                subtitle="Solusi kesehatan mental modern yang menggabungkan keahlian psikolog profesional dengan asisten AI cerdas.",
                cta_text="Mulai Konsultasi"
            ),
            LandingSection(
                section_name="digital",
                title="Fitur Digital Platform",
                subtitle="Akses bantuan kesehatan mental kapan saja dan di mana saja melalui platform digital kami yang aman.",
            ),
            LandingSection(
                section_name="biro",
                title="Layanan Biro Psikologi",
                subtitle="Kami menyediakan berbagai layanan profesional untuk individu, instansi, maupun organisasi.",
            ),
            LandingSection(
                section_name="keunggulan",
                title="Keunggulan Kami",
                subtitle="Mengapa mempercayakan kesehatan mental Anda kepada Corporate Psikologi Indonesia?",
            ),
            LandingSection(
                section_name="contact",
                title="Hubungi Kami",
                subtitle="Siap melangkah menuju diri yang lebih baik? Tim kami siap membantu Anda.",
            )
        ]

        # 2. Services
        services = [
            # Digital
            LandingService(
                title="CHAT AI",
                description="Konsultasi Cerdas",
                icon="MessageCircle",
                category="digital",
                order_number=1
            ),
            LandingService(
                title="EVALUASI",
                description="Asesmen Kesehatan",
                icon="Activity",
                category="digital",
                order_number=2
            ),
            LandingService(
                title="SPESIALIS",
                description="Sesi Profesional",
                icon="UserCheck",
                category="digital",
                order_number=3
            ),
            # Biro
            LandingService(
                title="Layanan Konseling & Coaching",
                description="Konsultasi tatap muka dan online dengan para ahli untuk solusi kesehatan mental yang personal dan efektif.",
                icon="MessageCircle",
                category="biro",
                order_number=4
            ),
            LandingService(
                title="Training",
                description="Program pelatihan pengembangan diri dan profesional yang dirancang untuk meningkatkan produktivitas dan kesejahteraan.",
                icon="GraduationCap",
                category="biro",
                order_number=5
            ),
            LandingService(
                title="Psikotes & Assesment",
                description="Layanan evaluasi psikologis komprehensif untuk kebutuhan rekrutmen, pendidikan, dan pemetaan potensi diri.",
                icon="ClipboardCheck",
                category="biro",
                order_number=6
            ),
            LandingService(
                title="Administrasi & Manajemen",
                description="Pendampingan sistem manajemen SDM dan tata kelola psikologi organisasi untuk efisiensi yang maksimal.",
                icon="Briefcase",
                category="biro",
                order_number=7
            ),
            LandingService(
                title="Edukasi & Sosialisasi",
                description="Seminar, workshop, dan kampanye kesadaran kesehatan mental untuk membangun masyarakat yang lebih sehat.",
                icon="Megaphone",
                category="biro",
                order_number=8
            )
        ]

        # 3. Advantages
        advantages = [
            Advantage(
                title="Psikolog Berlisensi",
                description="Seluruh tim kami adalah profesional yang memiliki izin praktik resmi dan berpengalaman.",
                icon="UserCheck",
                order_number=1
            ),
            Advantage(
                title="Kerahasiaan Terjamin",
                description="Privasi Anda adalah prioritas utama kami. Seluruh data dan sesi konsultasi bersifat rahasia.",
                icon="Lock",
                order_number=2
            ),
            Advantage(
                title="Berbasis Teknologi",
                description="Integrasi AI membantu mempercepat respon dan memudahkan akses bantuan psikologis.",
                icon="Cpu",
                order_number=3
            ),
            Advantage(
                title="Pendekatan Empati",
                description="Kami mendengarkan dengan hati untuk memberikan solusi yang paling sesuai dengan kebutuhan Anda.",
                icon="Heart",
                order_number=4
            )
        ]

        # 4. Operational Hours
        days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        hours = []
        for i, day in enumerate(days):
            hours.append(OperationalHour(
                day=day,
                note="08:00 - 20:00" if i < 5 else "09:00 - 15:00",
                order_number=i
            ))

        db.session.add_all(sections)
        db.session.add_all(services)
        db.session.add_all(advantages)
        db.session.add_all(hours)
        
        db.session.commit()
        print("Landing page data seeded successfully!")

if __name__ == "__main__":
    seed_landing()

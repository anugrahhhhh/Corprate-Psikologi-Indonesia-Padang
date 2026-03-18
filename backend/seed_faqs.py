from app import create_app
from app.extensions import db
from app.models.faq import FAQ

def seed_faqs():
    app = create_app()
    with app.app_context():
        # Clear existing
        FAQ.query.delete()

        faqs = [
            ("Bagaimana cara booking konsultasi?", "Login ke akun Anda, pilih menu Jadwal, pilih waktu yang tersedia, lalu lakukan konfirmasi pembayaran.", "layanan"),
            ("Berapa biaya konsultasi?", "Biaya tergantung jenis layanan dan durasi sesi. Silakan cek pada menu Jadwal.", "pembayaran"),
            ("Apakah tersedia layanan online?", "Ya, tersedia layanan online melalui video call.", "layanan"),
            ("Apakah tersedia layanan offline?", "Ya, layanan offline tersedia sesuai jadwal yang tertera.", "layanan"),
            ("Bagaimana cara membatalkan jadwal?", "Pembatalan dapat dilakukan maksimal 24 jam sebelum jadwal melalui menu Jadwal.", "kebijakan"),
            ("Apakah pembayaran bisa transfer bank?", "Ya, pembayaran dapat dilakukan melalui transfer bank yang tersedia.", "pembayaran"),
            ("Apakah data saya aman?", "Semua data bersifat rahasia dan dilindungi sesuai kebijakan privasi.", "keamanan"),
            ("Berapa lama durasi konsultasi?", "Durasi standar konsultasi adalah 60 menit.", "layanan"),
            ("Apakah bisa ganti jadwal?", "Perubahan jadwal dapat dilakukan maksimal 24 jam sebelumnya.", "kebijakan"),
            ("Bagaimana jika terlambat hadir?", "Jika terlambat lebih dari 15 menit, sesi tetap dihitung sesuai waktu booking.", "kebijakan"),
            ("Apakah bisa memilih psikolog?", "Ya, Anda dapat memilih psikolog sesuai preferensi dan jadwal.", "layanan"),
            ("Apakah tersedia konsultasi untuk anak?", "Ya, tersedia layanan psikologi anak.", "layanan"),
            ("Apakah bisa konsultasi tanpa akun?", "Tidak, Anda harus memiliki akun untuk booking.", "akun"),
            ("Bagaimana cara daftar akun?", "Klik tombol daftar dan isi data yang diperlukan.", "akun"),
            ("Apakah bisa refund?", "Refund mengikuti kebijakan yang berlaku dan diproses maksimal 7 hari kerja.", "kebijakan"),
            ("Bagaimana cara melihat riwayat konsultasi?", "Masuk ke menu Profil lalu pilih Riwayat Konsultasi.", "akun"),
            ("Apakah ada paket konsultasi?", "Ya, tersedia beberapa paket sesi dengan harga khusus.", "layanan"),
            ("Apakah konsultasi bersifat rahasia?", "Ya, semua sesi konsultasi dijamin kerahasiaannya.", "keamanan"),
            ("Bagaimana cara menghubungi admin?", "Anda dapat menghubungi admin melalui menu Kontak atau WhatsApp resmi.", "layanan"),
            ("Apa itu chatbot asisten?", "Chatbot AI kami adalah asisten dukungan emosional awal yang tersedia 24/7 untuk mendengarkan dan memberikan edukasi kesehatan mental.", "layanan"),
        ]

        for q, a, cat in faqs:
            db.session.add(FAQ(question=q, answer=a, category=cat, is_active=True))
        
        db.session.commit()
        print("FAQ data seeded successfully!")

if __name__ == "__main__":
    seed_faqs()

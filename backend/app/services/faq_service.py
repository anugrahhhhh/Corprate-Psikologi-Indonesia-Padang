from app.models.landing import OperationalHour
from app.models.faq import FAQ
import re

class FAQService:
    @staticmethod
    def _get_operational_hours_text():
        try:
            hours = OperationalHour.query.filter_by(is_active=True).order_by(OperationalHour.order_number).all()
            if not hours:
                return "Senin-Jumat pukul 09:00-17:00"
            
            # Map for easier lookup
            h_map = {h.day: h for h in hours}
            
            results = []
            
            # 1. Process Mon-Fri
            mon_to_fri = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
            mf_hours = [h_map.get(day) for day in mon_to_fri if day in h_map]
            
            if mf_hours:
                first = mf_hours[0]
                all_same = all(h.open_time == first.open_time and h.close_time == first.close_time for h in mf_hours)
                if all_same and len(mf_hours) == 5:
                    results.append(f"Senin-Jumat pukul {first.open_time.strftime('%H:%M')}-{first.close_time.strftime('%H:%M')}")
                else:
                    for h in mf_hours:
                        results.append(f"{h.day} {h.open_time.strftime('%H:%M')}-{h.close_time.strftime('%H:%M')}")

            # 2. Process Sat-Sun
            sat_sun = ['Sabtu', 'Minggu']
            ss_hours = [h_map.get(day) for day in sat_sun if day in h_map]
            
            if ss_hours:
                if len(ss_hours) == 2 and ss_hours[0].open_time == ss_hours[1].open_time and ss_hours[0].close_time == ss_hours[1].close_time:
                    results.append(f"Sabtu-Minggu pukul {ss_hours[0].open_time.strftime('%H:%M')}-{ss_hours[0].close_time.strftime('%H:%M')}")
                else:
                    for h in ss_hours:
                        results.append(f"{h.day} {h.open_time.strftime('%H:%M')}-{h.close_time.strftime('%H:%M')}")
            
            return ", ".join(results)
        except Exception:
            return "Senin-Jumat pukul 09:00-17:00"

    @staticmethod
    def check_faq(message):
        message_clean = re.sub(r'[^\w\s]', '', message.lower()).strip()
        
        # Rule: Who are you (Lebih spesifik, jangan hanya "kamu" atau "apa")
        who_are_you_kws = ["siapa kamu", "kamu siapa", "siapa dirimu", "apa itu copin", "apa itu chatbot", "identitasmu"]
        if any(kw in message_clean for kw in who_are_you_kws):
            return {
                "source": "faq",
                "confidence_score": 0.9,
                "message": "Aku adalah AI chatbot pendamping kesehatan mental dari Corporate Psikologi Indonesia (COPIN). Aku di sini untuk mendengarkan kamu, memberikan dukungan emosional, dan membantu kamu memahami diri sendiri lebih baik. Jika kamu butuh informasi layanan, aku juga bisa bantu menjawabnya!"
            }

        # Rule: Operational Hours (Lebih spesifik, jangan hanya "jam" atau "jadwal")
        hours_kws = ["jam operasional", "jam buka", "kapan buka", "jadwal kantor", "jadwal operasional"]
        if any(kw in message_clean for kw in hours_kws):
            hours_text = FAQService._get_operational_hours_text()
            return {
                "source": "faq",
                "confidence_score": 0.9,
                "message": f"Untuk layanan chatbot, aku tersedia 24/7 untuk menemanimu. 😊\n\nSedangkan untuk jadwal operasional kantor dan sesi psikolog kami, tersedia pada {hours_text}. Kamu bisa melakukan pemesanan sesi kapan saja melalui menu Booking."
            }

        # Check from FAQ database with improved matching
        try:
            all_faqs = FAQ.query.filter_by(is_active=True).all()
            best_match = None
            max_overlap = 0
            
            msg_words = set(message_clean.split())
            if not msg_words: return None

            for faq in all_faqs:
                q_clean = re.sub(r'[^\w\s]', '', faq.question.lower())
                q_words = set(q_clean.split())
                
                # Cari irisan kata kunci (kecuali kata bantu umum)
                common_stops = {
                    'apakah', 'bisa', 'dan', 'yang', 'saya', 'di', 'ke', 'untuk', 'cara', 'bagaimana',
                    'apa', 'siapa', 'kapan', 'dimana', 'mengapa', 'kenapa', 'aku', 'anda', 'kamu',
                    'ini', 'itu', 'adalah', 'dengan', 'pada', 'dari', 'oleh', 'saja', 'juga', 'hanya',
                    'telah', 'sudah', 'belum', 'akan', 'ingin', 'mau', 'harus', 'perlu', 'boleh',
                    'jika', 'kalau', 'seperti', 'karena', 'sehingga', 'biasanya'
                }
                q_keywords = q_words - common_stops
                msg_keywords = msg_words - common_stops
                
                overlap = len(q_keywords.intersection(msg_keywords))
                
                # Jika overlap tinggi, simpan sebagai kandidat terbaik
                if overlap > max_overlap:
                    max_overlap = overlap
                    best_match = faq
            
            # Hanya kembalikan jika ada overlap kata kunci yang signifikan (minimal 1 keyword unik)
            if best_match and max_overlap >= 1:
                return {
                    "source": "faq",
                    "confidence_score": 0.8,
                    "message": best_match.answer
                }
        except Exception:
            pass
            
        return None

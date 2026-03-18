import requests
import json
from flask import current_app

class AIService:
    @staticmethod
    def get_response(message, articles=None, emotion_level=0, explicit_request=False):
        api_key = current_app.config.get('OPENAI_API_KEY')
        provider = current_app.config.get('AI_PROVIDER', 'openai')

        if not api_key or api_key == 'sk-xxxx':
            return {
                "source": "ai",
                "confidence_score": 0.5,
                "message": "Maaf, AI belum dikonfigurasi oleh admin. Silakan tanyakan hal lain atau gunakan fitur 'Booking' untuk berkonsultasi langsung dengan psikolog kami."
            }

        context_text = ""
        if articles:
            context_text = "\n\nREFERENSI ARTIKEL:\n"
            for i, art in enumerate(articles):
                context_text += f"Artikel {i+1}: {art.title}\nKonten: {art.content}\n\n"

        system_prompt = (
            "Kamu adalah AI chatbot pendamping kesehatan mental untuk Corporate Psikologi Indonesia. "
            "Fungsi utamamu adalah mendengarkan curhatan user, memberikan respons empatik, dan menyesuaikan jawaban berdasarkan level emosional user (Level 1–4)."
            "\n"
            "ATURAN PENJAWABAN:\n"
            "1. RESPON EMPATIK: Jika user menulis curhatan atau pertanyaan emosional (contoh: 'Saya merasa cemas berat'), fokus menjawab secara empatik sesuai level emosionalnya.\n"
            "2. SARAN PROFESIONAL: Berikan saran ringan jika level emosional rendah (Level 1-2). Jika level emosional tinggi (Level 3-4) atau user meminta bantuan, sarankan konsultasi dengan psikolog secara lembut dan profesional.\n"
            "3. BAHASA NATURAL: Jawaban harus empatik, tidak menghakimi, relevan dengan konteks, dan menggunakan bahasa natural (seperti teman yang mengerti). Gunakan kata ganti 'kamu' agar lebih akrab.\n"
            "\n"
            "BATASAN PENTING:\n"
            "1. JANGAN memberikan diagnosis klinis atau label gangguan mental.\n"
            "2. JANGAN melakukan evaluasi formal kesehatan mental.\n"
            "3. Jika user menanyakan informasi faktual/layanan, jawaban akan dibantu oleh sistem FAQ kami. Fokuslah pada aspek dukungan emosional.\n"
            "\n"
            "INSTRUKSI LEVEL EMOSIONAL:\n"
        )

        # Instruksi spesifik berdasarkan Curhat Level
        if explicit_request:
            system_prompt += "\n- KONTAK PROFESIONAL: User meminta bantuan profesional. Berikan respon sangat mendukung dan arahkan untuk konsultasi dengan psikolog melalui menu Booking."
        else:
            if emotion_level == 0:
                system_prompt += "\n- Level 0 (Netral): Berikan respon percakapan normal yang ramah dan suportif."
            elif emotion_level == 1:
                system_prompt += "\n- Level 1 (Curhat Ringan): Dengarkan dengan sabar, berikan dukungan emosional ringan dan saran coping sederhana."
            elif emotion_level == 2:
                system_prompt += "\n- Level 2 (Curhat Sedang): Berikan respon empatik yang tulus dan strategi coping yang menenangkan."
            elif emotion_level == 3:
                system_prompt += "\n- Level 3 (Distress Emosional Kuat): Berikan validasi emosional mendalam dan sarankan konsultasi dengan psikolog secara lembut."
            elif emotion_level >= 4:
                system_prompt += "\n- Level 4 (High Distress/Krisis): Berikan respon sangat peka, validasi mendalam, dan sangat sarankan untuk berkonsultasi dengan psikolog demi keamanan dan kenyamanan user."

        system_prompt += (
            "\n\nTONE: Hangat, tenang, tidak menghakimi, mendukung, dan profesional. Hindari jawaban yang terdengar seperti robot."
        )

        if context_text:
            message_with_context = f"Pertanyaan User: {message}\n{context_text}"
        else:
            message_with_context = message

        if provider == 'openai':
            url = "https://api.openai.com/v1/chat/completions"
            model = "gpt-3.5-turbo"
        elif provider == 'groq':
            url = "https://api.groq.com/openai/v1/chat/completions"
            model = "llama-3.3-70b-versatile"
        else:
            return {
                "source": "ai",
                "confidence_score": 0.5,
                "message": "Layanan AI belum dikonfigurasi dengan benar."
            }

        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
        data = {
            "model": model,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": message_with_context}
            ]
        }
        try:
            response = requests.post(url, headers=headers, json=data, timeout=10)
            if response.status_code == 200:
                ai_msg = response.json()['choices'][0]['message']['content']
                return {
                    "source": "ai",
                    "confidence_score": 0.6,
                    "message": ai_msg
                }
            else:
                error_body = response.text
                print(f"AI Service Error ({response.status_code}): {error_body}")
                return {
                    "source": "ai",
                    "confidence_score": 0.5,
                    "message": f"Maaf, saat ini asisten AI sedang sibuk (Error: {response.status_code}). Silakan coba lagi nanti atau hubungi psikolog kami."
                }
        except Exception as e:
            print(f"AI Service Exception: {str(e)}")
            return {
                "source": "ai",
                "confidence_score": 0.5,
                "message": "Koneksi ke layanan AI terputus. Silakan gunakan fitur Booking jika butuh bantuan segera."
            }

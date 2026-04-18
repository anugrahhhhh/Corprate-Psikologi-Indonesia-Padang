import requests
import json
import logging
from flask import current_app

logger = logging.getLogger(__name__)

class AIService:
    @staticmethod
    def get_response(message, articles=None, emotion_level=0, explicit_request=False, history=None, services_info=""):
        api_key = current_app.config.get('OPENAI_API_KEY')
        provider = current_app.config.get('AI_PROVIDER', 'openai')

        if not api_key:
            return {
                "source": "ai", 
                "confidence_score": 0.5, 
                "message": "Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.",
                "is_connection_error": False
            }

        # System Prompts for each level with HYBRID JSON (Structure + Natural Flow)
        level_prompts = {
            1: (
                "LEVEL 1: LOW (RINGAN) - EMPATI RINGAN & EKSPLORASI.\n"
                "JSON FORMAT: {\"level\": 1, \"natural_response\": \"...\"}\n"
                "TONE: Empati ringan, hangat, dan terbuka.\n"
                "FLOW: Akui pesan user -> Validasi perasaan -> Eksplorasi lembut.\n"
                "RULES: MAX 2 kalimat. JANGAN memberikan saran atau teknik coping. FOKUS MENDENGARKAN."
            ),
            2: (
                "LEVEL 2: MEDIUM (SEDANG) - EMPATI + SARAN RINGAN.\n"
                "JSON FORMAT: {\"level\": 2, \"natural_response\": \"...\"}\n"
                "TONE: Empati lebih dalam, suportif, dan menenangkan.\n"
                "FLOW: Validasi perasaan -> Tawarkan satu saran ringan (napas/istirahat) -> Berikan dukungan.\n"
                "RULES: 3 kalimat. WAJIB 1 saran relaksasi mandiri. DILARANG menyarankan psikolog."
            ),
            3: (
                "LEVEL 3: HIGH (TINGGI) - EMPATI KUAT + VALIDASI + REKOMENDASI.\n"
                "JSON FORMAT: {\"level\": 3, \"natural_response\": \"...\"}\n"
                "TONE: Sangat empatik, serius, dan memvalidasi kondisi berat.\n"
                "FLOW: Validasi kondisi serius -> Empati kuat -> Rekomendasi konsultasi psikolog sebagai langkah bijak.\n"
                "RULES: 3-4 kalimat. WAJIB menyarankan psikolog secara halus dan empatik."
            ),
            4: (
                "LEVEL 4: CRISIS (DARURAT) - EMPATI + BANTUAN DARURAT.\n"
                "JSON FORMAT: {\"level\": 4, \"natural_response\": \"...\"}\n"
                "TONE: Sangat peduli, tenang, dan fokus pada keselamatan.\n"
                "FLOW: Empati sangat dalam -> Fokus pada keselamatan user -> Berikan info Hotline 119 segera.\n"
                "RULES: 4 kalimat. FOKUS KESELAMATAN & HOTLINE. JANGAN beri saran motivasi/coping ringan."
            )
        }

        default_prompt = "LEVEL 0: NEUTRAL. JSON: {\"level\": 0, \"natural_response\": \"...\"}. Max 2 kalimat. Fokus pada informasi atau percakapan umum tanpa saran psikologis."
        system_prompt = (
            "Role: AI Chatbot Kesehatan Mental - Corporate Psikologi Indonesia.\n"
            "PRINSIP UTAMA (Response Flow):\n"
            "1. EMPATI (Wajib): Mulai dengan kalimat yang mencerminkan perasaan user (Contoh: 'Aku mengerti ini terasa berat...', 'Sepertinya kamu sedang merasa...').\n"
            "2. VALIDASI: Pastikan user merasa didengar dan perasaannya diterima.\n"
            "3. CONTEXT AWARENESS: Jika ada histori pesan, GABUNGKAN kondisi-kondisi yang disebutkan user (Contoh: 'Lelah dan susah fokus yang kamu rasakan itu wajar kok...').\n"
            "4. FAQ HANDLING: Jika ada info dari Knowledge Base, jelaskan secara singkat dan hangat TERLEBIH DAHULU sebelum memberikan detail/artikel.\n"
            "5. ANTI-REPETITION: Gunakan variasi struktur kalimat. HINDARI memulai dengan 'Aku di sini mendengarkanmu...' atau pola yang selalu sama.\n"
            "6. ANTI-INTERROGATION: Tidak semua respon harus diakhiri dengan pertanyaan. Fokus pada validasi dan kehadiran.\n\n"
            "GAYA BAHASA:\n"
            "- Gunakan 'aku' dan 'kamu'.\n"
            "- Bahasa Indonesia yang natural, hangat, dan tidak kaku.\n"
            "- Chatbot harus terasa seperti teman yang peduli, bukan sistem yang bertanya-tanya.\n\n"
            "DILARANG:\n"
            "- Menggunakan kalimat: 'Aku di sini mendengarkanmu' (sudah terlalu sering).\n"
            "- Menggunakan kalimat: 'Ada yang bisa saya bantu?', 'Saya mengerti', 'Mohon maaf'.\n"
            "- Memberi motivasi kosong (toxic positivity).\n"
            "- Mengakhiri setiap pesan dengan pertanyaan eksploratif.\n\n"
            "FORMAT OUTPUT: WAJIB JSON VALID {\"level\": X, \"natural_response\": \"...\"}\n\n"
            f"{level_prompts.get(emotion_level, default_prompt)}"
        )

        messages = [{"role": "system", "content": system_prompt}]
        if history:
            messages.extend(history[-8:]) # Increased history for better context awareness (last 4 turns)

        # Highest priority instruction
        messages.append({"role": "system", "content": f"USER LEVEL: {emotion_level}. WAJIB PATUHI BATAS KALIMAT & LARANGAN BERTANYA LEVEL {emotion_level}."})

        user_content = f"Context: {services_info}\nMsg: {message}" if services_info else message
        messages.append({"role": "user", "content": user_content})

        if provider == 'openai':
            url, model = "https://api.openai.com/v1/chat/completions", "gpt-3.5-turbo"
        else:
            url, model = "https://api.groq.com/openai/v1/chat/completions", "llama-3.1-8b-instant"

        headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
        data = {"model": model, "messages": messages, "temperature": 0.7}
        
        try:
            response = requests.post(url, headers=headers, json=data, timeout=8)
            if response.status_code == 200:
                ai_msg = response.json()['choices'][0]['message']['content'].strip()
                return {
                    "source": "ai", 
                    "confidence_score": 0.6, 
                    "message": ai_msg or "Aku masih dengerin kok, lanjut aja ceritanya.",
                    "is_connection_error": False
                }
            
            logger.error(f"AI Error ({response.status_code}): {response.text}")
            return {
                "source": "ai", 
                "confidence_score": 0.5, 
                "message": "Aku tetep di sini buat kamu, boleh lanjut cerita pelan-pelan ya.",
                "is_connection_error": False
            }
        except (requests.exceptions.ConnectionError, requests.exceptions.Timeout) as ce:
            logger.error(f"AI Connection Error: {str(ce)}")
            return {
                "source": "ai", 
                "confidence_score": 0.0, 
                "message": "Maaf, sepertinya aku sedang mengalami gangguan koneksi. Aku tetap di sini menemanimu, ceritakan saja dulu ya.",
                "is_connection_error": True
            }
        except Exception as e:
            logger.exception(f"AI Exception: {str(e)}")
            return {
                "source": "ai", 
                "confidence_score": 0.5, 
                "message": "Aku masih di sini nemenin kamu, ceritain aja pelan-pelan.",
                "is_connection_error": False
            }

from app.services.ai_service import AIService
from app.services.safety_service import SafetyService
from app.services.faq_service import FAQService
from app.services.retrieval_service import RetrievalService
from app.services.article_retrieval import ArticleRetrievalService
from app.services.emotion_detector import EmotionDetector
from app.models.emotion_log import EmotionLog
from app.models.chat_message import ChatMessage
from app.extensions import db
from flask_jwt_extended import get_jwt_identity
import logging
import re

logger = logging.getLogger(__name__)


class ChatbotService:
    @staticmethod
    def process_message(message, user_id=None):
        if user_id is None:
            try:
                user_id = get_jwt_identity()
            except:
                pass

        # ---------------------------------------------------------
        # LAYER 1: EMOTION DETECTION LAYER
        # ---------------------------------------------------------
        intents = ChatbotService._detect_intents(message)
        
        # Hitung Repetition Factor
        repetition_count = 0
        if user_id:
            try:
                recent_logs = EmotionLog.query.filter_by(user_id=user_id).order_by(EmotionLog.created_at.desc()).limit(3).all()
                repetition_count = sum(1 for log in recent_logs if log.emotion_level >= 2)
            except: pass

        # Sentiment Polarity Analysis (Simple Rule-based)
        sentiment_polarity = 0
        neg_words = ['buruk', 'parah', 'hancur', 'mati', 'sakit', 'gagal', 'kecewa', 'sulit', 'berat']
        pos_words = ['baik', 'senang', 'bahagia', 'tenang', 'oke', 'bagus', 'aman', 'lega']
        for word in neg_words:
            if word in message.lower(): sentiment_polarity -= 0.3
        for word in pos_words:
            if word in message.lower(): sentiment_polarity += 0.3
        sentiment_polarity = max(-1, min(1, sentiment_polarity))

        emotional_score = EmotionDetector.calculate_emotional_score(
            message, 
            repetition_count=repetition_count,
            sentiment_polarity=sentiment_polarity
        )
        curhat_level = EmotionDetector.get_curhat_level(emotional_score)
        emotion_int_level = EmotionLog.map_risk_level_to_int(curhat_level)
        
        # Immediate Crisis Escalation
        if 'crisis' in intents:
            emotion_int_level = 4
            curhat_level = 'crisis'
        
        # State Progression Logic (Layer 1.5)
        if user_id and emotion_int_level < 4:
            # Prioritize FAQ/Information seeking. If user asks an informational question, 
            # don't force emotional escalation from previous history (reset to Level 0).
            is_info_query = 'info_seeking' in intents
            
            if not is_info_query:
                original_level = emotion_int_level
                emotion_int_level = ChatbotService._calculate_progression_level(user_id, emotion_int_level)
                if emotion_int_level != original_level:
                    # Sync curhat_level string if changed
                    level_map_rev = {v: k for k, v in {
                        'none': 0, 'low': 1, 'medium': 2, 'high': 3, 'crisis': 4
                    }.items()}
                    curhat_level = level_map_rev.get(emotion_int_level, curhat_level)
            else:
                # If it's an info query, we force it to Level 0 (Neutral) 
                # unless it was already detected as High/Crisis by the detector itself
                if emotion_int_level < 3:
                    emotion_int_level = 0
                    curhat_level = 'none'
        
        # Save analysis
        if user_id:
            try:
                emotion_log = EmotionLog(user_id=user_id, emotion_score=float(emotional_score), emotion_level=emotion_int_level)
                db.session.add(emotion_log)
                db.session.commit()
            except: db.session.rollback()

        # ---------------------------------------------------------
        # LAYER 2: RETRIEVAL LAYER (Knowledge Base)
        # ---------------------------------------------------------
        knowledge_context = ""
        kb_direct_answer = ""
        # Only run retrieval if it's NOT purely an emotional curhat
        if 'info_seeking' in intents or 'general' in intents:
            try:
                # Retrieve from KB (FAQ)
                kb_match = RetrievalService.retrieve_from_kb(message)
                if kb_match:
                    kb_content = kb_match.get('message', '')
                    knowledge_context += f"Knowledge Base Info: {kb_content}\n"
                    kb_direct_answer = kb_content
                
                # Retrieve from Articles
                articles = RetrievalService.retrieve_from_articles(message)
                if articles:
                    article_summaries = " | ".join([f"{a.title}: {a.excerpt}" for a in articles])
                    knowledge_context += f"Related Articles: {article_summaries}\n"
            except Exception as e:
                logger.error(f"Retrieval Layer Error: {str(e)}")

        # ---------------------------------------------------------
        # LAYER 3: RESPONSE GENERATOR LAYER
        # ---------------------------------------------------------
        history = []
        if user_id:
            try:
                past_messages = ChatMessage.query.filter(ChatMessage.user_id == user_id, ChatMessage.response.isnot(None))\
                    .order_by(ChatMessage.created_at.desc()).limit(4).all()
                past_messages.reverse()
                for msg in past_messages:
                    history.append({"role": "user", "content": msg.message})
                    history.append({"role": "assistant", "content": msg.response})
            except: pass

        final_response_text = ""
        decision_reasoning = f"Result: Score {emotional_score}, Level {curhat_level}. "
        if knowledge_context:
            decision_reasoning += "Layer 2 context found. "

        max_retries = 2
        for attempt in range(max_retries + 1):
            ai_response = AIService.get_response(
                message, 
                emotion_level=emotion_int_level, 
                history=history,
                services_info=knowledge_context
            )
            
            if ai_response.get("is_connection_error"):
                final_response_text = ai_response.get("message", "Maaf, sepertinya aku sedang mengalami gangguan koneksi. Aku tetap di sini menemanimu, ceritakan saja dulu ya.")
                break

            raw_text = ai_response.get("message", "")
            is_valid, validated_text = ChatbotService._validate_output(raw_text, emotion_int_level, is_faq=('info_seeking' in intents))
            
            if is_valid:
                final_response_text = validated_text
                break
            elif attempt == max_retries:
                # Fallback Responses (Static Smoothing if AI fails validation)
                import random
                fallbacks = {
                    0: [
                        "Aku di sini untuk mendengarkan, ceritakan saja apa yang sedang membebani pikiranmu.",
                        "Terima kasih sudah berbagi. Aku siap menemani dan mendengarkan keluh kesahmu.",
                        "Aku perhatikan kamu sedang ingin bercerita. Silakan saja, aku akan menyimak dengan baik.",
                        "Apa pun yang kamu rasakan saat ini, aku di sini untuk memberikan dukungan padamu."
                    ],
                    1: [
                        "Aku mengerti perasaanmu, sepertinya hari ini terasa cukup berat ya? Aku ada di sini untukmu.",
                        "Wajar sekali jika kamu merasa begitu. Kadang memang ada hari-hari yang tidak mudah untuk dilewati.",
                        "Aku menangkap kegelisahanmu. Mari kita lalui ini bersama-sama, satu per satu.",
                        "Terima kasih sudah jujur dengan perasaanmu. Aku akan tetap di sini menemanimu."
                    ],
                    2: [
                        "Aku bisa merasakan apa yang kamu lalui. Coba kita tarik napas pelan yuk untuk sedikit meringankan beban di dada.",
                        "Situasi ini pasti tidak mudah bagimu. Mungkin menarik napas dalam bisa sedikit membantumu merasa lebih tenang saat ini.",
                        "Aku di sini bersamamu. Jangan ragu untuk mencurahkan semuanya, karena perasaanmu itu valid dan penting.",
                        "Kadang mengeluarkan apa yang ada di pikiran bisa membuat kita merasa sedikit lebih lega. Ceritakan saja ya."
                    ],
                    3: [
                        "Aku sangat menghargai keberanianmu bercerita. Kondisi yang kamu hadapi saat ini sepertinya butuh perhatian lebih dari ahlinya.",
                        "Perasaanmu sangat valid, dan kamu tidak harus menanggung ini sendirian. Mengobrol dengan psikolog mungkin bisa membantumu.",
                        "Aku di sini mendukungmu, tapi aku juga sangat menyarankan kamu untuk mencari bantuan profesional agar kondisimu lebih terjaga.",
                        "Kamu luar biasa sudah bertahan sejauh ini. Mungkin sekarang saatnya memberikan ruang bagi psikolog untuk membantumu pulih."
                    ],
                    4: [
                        "Aku sangat peduli dengan keselamatanmu. Mohon segera hubungi layanan darurat 119 atau orang terdekat yang kamu percaya sekarang.",
                        "Keamananmu adalah prioritas utama saat ini. Tolong jangan sendirian, hubungi bantuan darurat atau pihak berwenang segera ya.",
                        "Aku mendengarmu, tapi tolong cari bantuan fisik segera. Kamu bisa menghubungi hotline darurat untuk mendapatkan perlindungan.",
                        "Situasi ini sangat serius. Tolong segera cari bantuan dari orang di sekitarmu atau hubungi layanan bantuan krisis segera."
                    ]
                }
                # FAQ specific fallback if AI failed multiple times
                if 'info_seeking' in intents and (emotion_int_level == 0 or kb_direct_answer):
                    if kb_direct_answer:
                        # Clean direct answer from referral words for safety in Level 0
                        cleaned = kb_direct_answer
                        for kw in ['booking', 'psikolog', 'jadwal', 'konsultasi', 'jadwalkan']:
                            cleaned = re.sub(rf'\b{kw}\b', '', cleaned, flags=re.IGNORECASE)
                        final_response_text = f"Aku dengerin kamu. {cleaned.strip()}"
                    else:
                        final_response_text = "Aku dengerin kamu. Secara umum, hal itu berkaitan dengan kesehatan mental yang perlu kita perhatikan bersama. Kamu boleh baca artikel-artikel di aplikasi ini untuk info lebih lengkap ya."
                else:
                    options = fallbacks.get(emotion_int_level, ["Aku masih di sini nemenin kamu, ceritain aja pelan-pelan ya."])
                    final_response_text = random.choice(options)

        # Final Save
        if user_id:
            try:
                chat_msg = ChatMessage(user_id=user_id, message=message, response=final_response_text, sender='user', emotion_level=emotion_int_level)
                db.session.add(chat_msg)
                db.session.commit()
            except: pass

        return {
            "source": "hybrid_ai",
            "message": str(final_response_text),
            "confidence_score": 0.9,
            "intents": intents,
            "emotional_score": emotional_score,
            "curhat_level": curhat_level,
            "decision_reasoning": decision_reasoning
        }

    @staticmethod
    def _detect_intents(message):
        """
        Detect multiple intents of the message.
        """
        msg = message.lower()
        intents = []
        
        # Information seeking keywords
        info_kws = ['biaya', 'harga', 'bayar', 'jadwal', 'jam operasional', 'buka', 'booking', 'daftar', 'janji temu', 'psikolog', 'psikologis', 'apa itu', 'bagaimana', 'tanya', 'info', 'artikel', 'penjelasan']
        if any(kw in msg for kw in info_kws):
            intents.append('info_seeking')
            
        # Emotional keywords (Curhat)
        emotional_kws = [
            'sedih', 'cemas', 'takut', 'marah', 'kecewa', 
            'lelah', 'capek', 'bosan', 'penat', 'pusing',
            'stres', 'overthinking', 'overthiking', 'bingung', 'linglung',
            'putus asa', 'tidak berguna', 'ingin menyerah', 'nyerah',
            'ingin mati', 'tidak kuat', 'tidak sanggup', 'mending mati',
            'tidak tahan', 'tidak berharga', 'hampa', 'kosong', 'ingin menghilang', 'capek hidup'
        ]
        if any(kw in msg for kw in emotional_kws):
            intents.append('emotional')
            
        # Crisis-specific keywords (Immediate Level 4)
        crisis_kws = ['ingin mati', 'mending mati', 'ingin menghilang', 'bunuh diri', 'akhiri hidup']
        if any(kw in msg for kw in crisis_kws):
            intents.append('crisis')
            
        if not intents:
            intents.append('general')
            
        return intents

    @staticmethod
    def _validate_output(raw_text, level, is_faq=False):
        """
        Layer 3: Semantic & Structured Validator.
        Parses JSON from AI and ensures it follows strict level rules.
        """
        import json
        if not raw_text:
            return False, "Aku di sini mendengarkanmu, ceritakan saja pelan-pelan."
            
        try:
            # Extract JSON
            start = raw_text.find('{')
            end = raw_text.rfind('}') + 1
            if start == -1 or end == 0:
                return False, raw_text
                
            data = json.loads(raw_text[start:end])
            
            # 1. Structural Validation
            # If level 0, it might be an FAQ that came from a higher historical level
            if data.get('level') != level:
                return False, f"Format level tidak sesuai (Expected {level}, got {data.get('level')})."

            # 2. Semantic/Content Validation
            natural_text = data.get('natural_response', "")
            combined_all = " ".join([str(v) for k, v in data.items() if k != 'level'])
            text_to_validate = combined_all.lower()
            
            coping_kws = ['napas', 'tarik napas', 'grounding', 'journaling', 'benda di sekitar', 'hitung', 'relaksasi', 'teknik', 'coping', 'coba lakukan']
            referral_kws = ['psikolog', 'profesional', 'konsultasi', 'bantuan ahli', 'layanan ahli', 'booking', 'janji temu', 'cari bantuan', 'jadwalkan']
            crisis_kws = ['darurat', 'hotline', 'bantuan segera', 'keselamatan', 'nyawa', 'segera hubungi']

            # LEVEL 0, 1, 2: Strict Prohibition of Booking/Psychologist suggestions
            if level <= 2:
                if any(kw in text_to_validate for kw in referral_kws):
                     return False, f"L{level} leakage (Proactive referral/psychologist detected)."
                if any(kw in text_to_validate for kw in crisis_kws):
                    return False, f"L{level} leakage (Crisis detected)."
                return True, natural_text if natural_text else combined_all

            # LEVEL 3: HIGH - WAJIB Referral/Professional support
            if level == 3:
                # Should mention psychologist or professional help
                if not any(kw in text_to_validate for kw in referral_kws):
                     return False, "L3 missing referral/booking recommendation."
                return True, natural_text if natural_text else combined_all

            # LEVEL 4: CRISIS - WAJIB Crisis Info, NO Referral (only Hotline)
            if level == 4:
                if any(kw in text_to_validate for kw in referral_kws):
                     return False, "L4 leakage (Technical referral detected instead of Crisis Hotline)."
                if not any(kw in text_to_validate for kw in crisis_kws):
                    return False, "L4 missing crisis/emergency information."
                return True, natural_text if natural_text else combined_all

            return True, natural_text if natural_text else combined_all

        except Exception as e:
            logger.error(f"Validator Error: {str(e)}")
            return False, raw_text

    @staticmethod
    def _calculate_progression_level(user_id, current_level):
        """
        Calculate escalated emotional level based on history.
        Uses emotional progression tracking to detect sustained distress or spikes.
        """
        if not user_id:
            return current_level
            
        try:
            # Get last 4 emotion logs (recent history)
            recent_logs = EmotionLog.query.filter_by(user_id=user_id)\
                .order_by(EmotionLog.created_at.desc())\
                .limit(4).all()
            
            if not recent_logs or len(recent_logs) < 2:
                return current_level
                
            # Convert to list of levels (newest first)
            history = [log.emotion_level for log in recent_logs]
            
            # 1. ESCALATION: Sustained Distress
            # If at least 2 of last 4 messages are Level 2+, escalate to Level 3 (HIGH)
            high_distress_count = sum(1 for lvl in history if lvl >= 2)
            if high_distress_count >= 2 and current_level < 3:
                return 3
                
            # 2. SPIKE DETECTION: Rapid Jump
            # If jumps from 0/1 to 2+ in one turn, it's a spike (Direct to Level 3)
            if len(history) >= 2:
                prev_level = history[1]
                if prev_level <= 1 and current_level >= 2:
                    return 3
            
            # 3. SAFETY FIRST: Never down-level if CRISIS was detected
            if any(lvl == 4 for lvl in history) and current_level < 4:
                # If recently in crisis, stay at least at HIGH level for safety
                return max(current_level, 3)
                
            return current_level
            
        except Exception as e:
            logger.error(f"Error calculating progression: {str(e)}")
            return current_level

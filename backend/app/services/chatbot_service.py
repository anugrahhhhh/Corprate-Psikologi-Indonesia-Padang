from app.services.ai_service import AIService
from app.services.safety_service import SafetyService
from app.services.faq_service import FAQService
from app.services.retrieval_service import RetrievalService
from app.services.conversation_state_service import ConversationStateService
from app.services.article_retrieval import ArticleRetrievalService
from app.services.emotion_detector import EmotionDetector
from app.models.emotion_log import EmotionLog
from app.extensions import db
from flask_jwt_extended import get_jwt_identity
import logging

logger = logging.getLogger(__name__)


class ChatbotService:
    @staticmethod
    def process_message(message, user_id=None):
        if user_id is None:
            try:
                user_id = get_jwt_identity()
            except:
                pass

        # Get conversation state
        user_state = ConversationStateService.get_user_state(user_id)

        # Handle existing conversation states (like booking_offered)
        state_result = ChatbotService._check_conversation_state(user_id, message)
        if state_result:
            return state_result

        # LAYER 1: FAQ Check (Factual/Procedural)
        # Sesuai aturan: Gunakan FAQ untuk informasi factual/prosedural
        faq_result = FAQService.check_faq(message)
        if faq_result:
            return {
                "source": "faq",
                "message": faq_result.get("message"),
                "confidence_score": faq_result.get("confidence_score"),
                "intent": "factual_info"
            }

        # LAYER 2: Intent Detection
        intent = ChatbotService._detect_intent(message)
        
        # LAYER 3: Emotional Analysis
        emotional_score = EmotionDetector.calculate_emotional_score(message)
        curhat_level = EmotionDetector.get_curhat_level(emotional_score)
        emotion_int_level = EmotionLog.map_risk_level_to_int(curhat_level)
        
        # Deteksi permintaan eksplisit bantuan profesional
        explicit_request_phrases = [
            'ingin konsultasi', 'ingin bicara dengan psikolog', 'ingin bicara sama psikolog',
            'perlu ke psikolog', 'butuh psikolog', 'daftar konsultasi', 'jadwal psikolog',
            'mau konsul', 'butuh bantuan profesional', 'apakah saya perlu ke psikolog'
        ]
        is_explicit_request = any(phrase in message.lower() for phrase in explicit_request_phrases)
        
        # Save emotional analysis to database
        try:
            emotion_log = EmotionLog(
                user_id=user_id,
                emotion_score=float(emotional_score),
                emotion_level=emotion_int_level
            )
            db.session.add(emotion_log)
            db.session.commit()
            logger.info(f"Emotional analysis saved to database for user {user_id}")
        except Exception as e:
            db.session.rollback()
            logger.error(f"Failed to save emotional analysis: {str(e)}")
        
        # LAYER 4: AI Conversation (Primary Response for Curhat)
        # Fokus menjawab secara empatik sesuai level user
        articles = RetrievalService.retrieve_from_articles(message)
        ai_response = AIService.get_response(
            message, 
            articles=articles, 
            emotion_level=emotion_int_level,
            explicit_request=is_explicit_request
        )
        
        # Base result
        result = {
            "source": "hybrid_ai",
            "message": ai_response.get("message", ""),
            "confidence_score": ai_response.get("confidence_score", 0.6),
            "intent": intent,
            "emotional_score": emotional_score,
            "curhat_level": curhat_level
        }

        # LAYER 5: Knowledge Suggestion (Articles as additional reference)
        if intent in ['emotional', 'general_question']:
            top_articles = ArticleRetrievalService.find_top_articles(message, top_k=2, threshold=0.4)
            if top_articles:
                result["recommended_articles"] = []
                recommendation_text = "\n\nArtikel Terkait:\n"
                for article, score in top_articles:
                    result["recommended_articles"].append({
                        "id": article.id,
                        "title": article.title,
                        "excerpt": article.excerpt,
                        "link": f"/articles/{article.id}"
                    })
                    recommendation_text += f"- {article.title}\n"
                result["message"] += recommendation_text

        # LAYER 6: Service Recommendation
        # Suggest booking ONLY if high risk (level 3/4) or user explicitly asks for professional help
        should_recommend = (emotion_int_level >= 3) or is_explicit_request
        
        if should_recommend:
            recommendation_msg = "Jika kamu merasa perasaan ini berat, konsultasi dengan psikolog kami bisa membantu. Kamu bisa mengatur jadwal sesi melalui menu Booking."
            
            result["recommend_service"] = True
            result["service_message"] = recommendation_msg
            result["action"] = "show_booking_button"
            result["booking_link"] = "/booking" 
            
            result["message"] += f"\n\n{recommendation_msg}"
            ConversationStateService.set_user_state(user_id, 'booking_offered')

        return result

    @staticmethod
    def _detect_intent(message):
        """
        LAYER 1: Detect intent of the message.
        """
        msg = message.lower()
        
        # Service questions keywords
        service_kws = ['biaya', 'harga', 'bayar', 'jadwal', 'jam operasional', 'buka', 'booking', 'daftar', 'janji temu', 'psikolog']
        if any(kw in msg for kw in service_kws):
            return 'service_question'
            
        # Emotional keywords (subset of EmotionDetector but focused on intent)
        emotional_kws = ['sedih', 'cemas', 'takut', 'marah', 'kecewa', 'lelah', 'stres', 'bingung', 'putus asa', 'ingin menyerah']
        if any(kw in msg for kw in emotional_kws):
            return 'emotional'
            
        return 'general_question'

    @staticmethod
    def _check_conversation_state(user_id, message):
        state = ConversationStateService.get_user_state(user_id)
        
        if state == 'booking_offered':
            # This handles yes/no to booking recommendation
            return ConversationStateService.handle_booking_offered_state(user_id, message)
        
        return None

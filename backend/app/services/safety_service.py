from app.models.knowledge_base import KnowledgeBase
from app.extensions import db

class SafetyService:
    CRISIS_KEYWORDS = ['bunuh diri', 'self harm', 'tidak ingin hidup', 'ingin mati', 'mengakhiri hidup', 'putus asa', 'tidak ada harapan', 'menyakiti diri']

    @staticmethod
    def check_crisis(message, user_id=None):
        message_lower = message.lower()
        for keyword in SafetyService.CRISIS_KEYWORDS:
            if keyword in message_lower:
                return {
                    "source": "crisis",
                    "confidence_score": 1.0,
                    "message": "Aku benar-benar peduli dengan keselamatan kamu. Kalau kamu merasa tidak aman sekarang, penting sekali untuk segera menghubungi layanan darurat (119 ext 8) atau orang yang kamu percaya seperti keluarga atau teman dekat.\n\nKamu tidak sendirian dalam hal ini, dan ada orang yang ingin membantu kamu.",
                    "high_risk": True
                }
        return None

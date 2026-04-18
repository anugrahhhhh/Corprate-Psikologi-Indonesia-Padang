import re
import logging

logger = logging.getLogger(__name__)


class EmotionDetector:
    """
    Rule-based emotional scoring system untuk mendeteksi emotional distress
    dalam chat messages pengguna.
    """
    
    # Keyword scoring dictionary disesuaikan untuk formula skripsi & 4-level triage
    EMOTIONAL_KEYWORDS = {
        # Negative Keywords (+2) -> LOW target
        2: [
            'capek', 'lelah', 'bosan', 'penat', 'pusing', 'murung',
            'sedih', 'sad', 'unhappy', 'duka', 'berduka', 'kosong', 'hampa',
            'takut', 'kecewa', 'bingung', 'linglung', 'bimbang', 'stres', 
            'stress', 'setres', 'overthinking', 'overthiking', 'cemas', 'anxiety', 'anxious',
            'gelisah', 'resah', 'khawatir', 'was-was', 'marah', 'angry', 
            'kesal', 'sebal', 'jengkel', 'kecewa'
        ],
        
        # Strong Negative Keywords (+5) -> MEDIUM target
        5: [
            'putus asa', 'hopeless', 'tidak berguna', 'useless', 'tidak berharga',
            'dunia lebih baik tanpa aku'
        ],

        # High Distress Keywords (+10) -> HIGH target (Booking Psychologist)
        10: [
            'nyerah', 'menyerah', 'tidak kuat', 'ingin menyerah', 'tidak sanggup', 
            'tidak tahan', 'capek hidup'
        ],

        # Crisis Keywords (+15) -> CRISIS target (Direct trigger)
        15: [
            'ingin mati', 'want to die', 'ingin bunuh diri', 'suicide', 
            'tidak ingin hidup', 'mending mati', 'ingin mengakhiri', 'akhiri hidup',
            'bunuh diri', 'ingin menghilang'
        ]
    }
    
    # Negation words yang bisa menurunkan score
    NEGATION_WORDS = [
        'tidak', 'bukan', 'no', 'nope', 'nah', 'gak',
        'belum', 'tidak akan', 'tidak pernah', 'jangan',
        'tidaklah', 'bukan begitu', 'untungnya tidak'
    ]
    
    @classmethod
    def calculate_emotional_score(cls, message, repetition_count=0, sentiment_polarity=0):
        """
        Formula Skor Emosi (Skripsi):
        Total = (Sum Negative Keywords * 2) + (Sum Crisis Keywords * 5) + 
                (Repetition * 1) + (Sentiment Polarity [-1 to 1] * -1)
        """
        if not message or not isinstance(message, str):
            return 0
        
        try:
            message_lower = message.lower().strip()
            keyword_score = 0
            found_keywords = set()
            
            # 1. Keyword Score
            all_keywords = []
            for score_value, keywords in cls.EMOTIONAL_KEYWORDS.items():
                for kw in keywords:
                    all_keywords.append((kw, score_value))
            
            all_keywords.sort(key=lambda x: len(x[0]), reverse=True)
            
            for keyword, score_value in all_keywords:
                # Gunakan word boundary untuk keakuratan
                if re.search(rf'\b{re.escape(keyword)}\b', message_lower):
                    # Check if any part of this keyword was already matched as part of a longer keyword
                    already_matched = False
                    for matched_kw in found_keywords:
                        if keyword in matched_kw:
                            already_matched = True
                            break
                    
                    if already_matched:
                        continue
                        
                    # Check for negation
                    if cls._has_negation_before_keyword(message_lower, keyword):
                        continue
                    
                    keyword_score += score_value
                    found_keywords.add(keyword)
            
            # 2. Apply Formula
            # Repetition memberikan bobot +1 per pesan berulang dengan emosi serupa
            repetition_bonus = repetition_count * 1
            
            # Sentiment Polarity memberikan penyesuaian (negatif menambah skor)
            # Polarity -1 (Sangat negatif) -> +1 score
            # Polarity +1 (Positif) -> -1 score
            sentiment_adjustment = sentiment_polarity * -1
            
            total_score = keyword_score + repetition_bonus + sentiment_adjustment
            
            logger.debug(f"Score Components: KW={keyword_score}, Rep={repetition_bonus}, Sent={sentiment_adjustment}")
            return max(0, total_score)
            
        except Exception as e:
            logger.error(f"Error calculating emotional score: {str(e)}")
            return 0
    
    @classmethod
    def _has_negation_before_keyword(cls, message, keyword):
        """
        Check if keyword memiliki negation word sebelumnya dalam close proximity.
        """
        try:
            keyword_pos = message.find(keyword)
            if keyword_pos == -1:
                return False
            
            # Look at text before keyword (max 30 chars back)
            before_text = message[max(0, keyword_pos - 30):keyword_pos]
            
            # Check for negation words
            for negation in cls.NEGATION_WORDS:
                if negation in before_text:
                    negation_pos = before_text.rfind(negation)
                    distance = len(before_text) - negation_pos
                    if distance <= 10:
                        return True
            
            return False
            
        except Exception as e:
            logger.error(f"Error checking negation: {str(e)}")
            return False
    
    @classmethod
    def is_high_risk(cls, score):
        """
        Determine jika score menunjukkan high risk / crisis situation (Level 3 - Berat).
        """
        return score >= 10
    
    @classmethod
    def get_curhat_level(cls, score):
        """
        Get descriptive 'Curhat Level' berdasarkan emotional score (4 Levels).
        
        Args:
            score (int): Emotional score
            
        Returns:
            str: Level ('none', 'low', 'medium', 'high', 'crisis')
        """
        if score == 0:
            return 'none'
        elif score < 5:
            return 'low' # Mild (capek, lelah, bosan)
        elif score < 10:
            return 'medium' # Moderate (stres, overthinking, cemas)
        elif score < 15:
            return 'high' # Strong emotional distress (putus asa, tidak berguna, menyerah)
        else:
            return 'crisis' # Severe distress or crisis keywords detected
    
    @classmethod
    def get_detected_keywords(cls, message):
        """
        Get list of emotional keywords yang terdeteksi dalam message.
        Useful untuk logging dan debugging.
        
        Args:
            message (str): User message
            
        Returns:
            dict: {score_level: [detected_keywords]}
        """
        if not message or not isinstance(message, str):
            return {}
        
        try:
            message_lower = message.lower().strip()
            detected = {}
            
            for score_value, keywords in cls.EMOTIONAL_KEYWORDS.items():
                detected_at_level = []
                for keyword in keywords:
                    if keyword in message_lower:
                        if not cls._has_negation_before_keyword(message_lower, keyword):
                            detected_at_level.append(keyword)
                
                if detected_at_level:
                    detected[score_value] = detected_at_level
            
            return detected
            
        except Exception as e:
            logger.error(f"Error detecting keywords: {str(e)}")
            return {}

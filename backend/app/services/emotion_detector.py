import re
import logging

logger = logging.getLogger(__name__)


class EmotionDetector:
    """
    Rule-based emotional scoring system untuk mendeteksi emotional distress
    dalam chat messages pengguna.
    """
    
    # Keyword scoring dictionary
    EMOTIONAL_KEYWORDS = {
        # Score +1: Low distress indicators
        1: [
            'sedih', 'sad', 'unhappy', 'duka', 'berduka', 'murung',
            'lelah', 'tired', 'exhausted', 'penat', 'capek', 'pusing',
            'kosong', 'empty', 'hampa', 'sunyi',
            'takut', 'afraid', 'takut-takutan', 'was-was', 'khawatir',
            'cemas', 'anxiety', 'anxious', 'gelisah', 'resah',
            'marah', 'angry', 'kesal', 'jengkel', 'sebal', 'geram',
            'kecewa', 'disappointed', 'disappointment', 'miris'
        ],
        
        # Score +2: Medium distress indicators
        2: [
            'putus asa', 'hopeless', 'despair', 'desperate', 'desperate situation',
            'tidak berguna', 'useless', 'worthless', 'tidak berharga',
            'bunuh diri', 'suicide', 'menyakiti diri', 'self-harm',
            'tidak ada harapan', 'no hope', 'no future', 'tidak ada masa depan',
            'bosan hidup', 'fed up', 'sick of life', 'muak', 'kehabisan akal',
            'hidupku buruk', 'hidupku kacau', 'hidupku berantakan'
        ],
        
        # Score +5: High risk crisis indicators
        5: [
            'ingin menyerah', 'want to give up', 'give up', 'menyerah',
            'ingin mati', 'want to die', 'ingin bunuh diri', 'want to kill myself',
            'ingin mengakhiri', 'want to end it', 'ingin habis', 'ingin pergi',
            'tidak ingin hidup', 'dont want to live', 'tidak mau hidup',
            'mending mati', 'better off dead', 'dunia lebih baik tanpa aku',
            'plan to die', 'rencana bunuh diri', 'sudah siap', 'sudah memutuskan'
        ]
    }
    
    # Negation words yang bisa menurunkan score
    NEGATION_WORDS = [
        'tidak', 'bukan', 'no', 'nope', 'nah', 'gak',
        'belum', 'tidak akan', 'tidak pernah', 'jangan',
        'tidaklah', 'bukan begitu', 'untungnya tidak'
    ]
    
    @classmethod
    def calculate_emotional_score(cls, message):
        """
        Calculate emotional distress score dari message.
        
        Args:
            message (str): User message
            
        Returns:
            int: Emotional score (0 = no distress, higher = more distress)
        """
        if not message or not isinstance(message, str):
            return 0
        
        try:
            message_lower = message.lower().strip()
            total_score = 0
            
            # Iterate through each scoring level
            for score_value, keywords in cls.EMOTIONAL_KEYWORDS.items():
                for keyword in keywords:
                    # Check if keyword exists in message
                    if keyword in message_lower:
                        # Check for negation before keyword
                        if cls._has_negation_before_keyword(message_lower, keyword):
                            # Negation found, skip this match
                            continue
                        
                        # Add score for this keyword
                        total_score += score_value
                        logger.debug(f"Found keyword '{keyword}' (+{score_value}), total: {total_score}")
            
            # Normalize to prevent score inflation from very long messages
            word_count = len(message_lower.split())
            if word_count > 100:
                # Penalty for spam-like messages
                total_score = min(total_score, 10)  # Cap at 10 for very long messages
            
            logger.info(f"Emotional score for message: {total_score}")
            return total_score
            
        except Exception as e:
            logger.error(f"Error calculating emotional score: {str(e)}")
            return 0
    
    @classmethod
    def _has_negation_before_keyword(cls, message, keyword):
        """
        Check if keyword memiliki negation word sebelumnya dalam close proximity.
        
        Args:
            message (str): Full message in lowercase
            keyword (str): Keyword to check
            
        Returns:
            bool: True jika ada negation sebelum keyword
        """
        try:
            # Find position of keyword in message
            keyword_pos = message.find(keyword)
            if keyword_pos == -1:
                return False
            
            # Look at text before keyword (max 30 chars back)
            before_text = message[max(0, keyword_pos - 30):keyword_pos]
            
            # Check for negation words
            for negation in cls.NEGATION_WORDS:
                if negation in before_text:
                    # Additional check: negation should be reasonably close
                    negation_pos = before_text.rfind(negation)
                    distance = len(before_text) - negation_pos
                    if distance <= 25:  # Within reasonable proximity
                        return True
            
            return False
            
        except Exception as e:
            logger.error(f"Error checking negation: {str(e)}")
            return False
    
    @classmethod
    def is_high_risk(cls, score):
        """
        Determine jika score menunjukkan high risk / crisis situation.
        
        Args:
            score (int): Emotional score
            
        Returns:
            bool: True jika score >= 5 (high risk), False otherwise
        """
        return score >= 5
    
    @classmethod
    def get_curhat_level(cls, score):
        """
        Get descriptive 'Curhat Level' berdasarkan emotional score.
        
        Args:
            score (int): Emotional score
            
        Returns:
            str: Level ('none', 'level_1', 'level_2', 'level_3', 'level_4')
        """
        if score == 0:
            return 'none'
        elif score < 2:
            return 'level_1' # Mild (stress, tired, overthinking)
        elif score < 5:
            return 'level_2' # Moderate (sadness, anxiety, confusion)
        elif score < 10:
            return 'level_3' # Strong emotional distress
        else:
            return 'level_4' # High distress / crisis indicators
    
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

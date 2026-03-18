from app.extensions import db
from app.models.user import User
import logging

logger = logging.getLogger(__name__)


class ConversationStateService:
    @staticmethod
    def get_user_state(user_id):
        if not user_id:
            return None
        
        try:
            user = User.query.filter_by(id=user_id).first()
            if user:
                return user.conversation_state or 'normal_chat'
            return 'normal_chat'
        except Exception as e:
            print(f"Error getting user state: {str(e)}")
            return 'normal_chat'

    @staticmethod
    def set_user_state(user_id, state):
        if not user_id:
            return False
        
        try:
            user = User.query.filter_by(id=user_id).first()
            if user:
                user.conversation_state = state
                db.session.commit()
                return True
            return False
        except Exception as e:
            print(f"Error setting user state: {str(e)}")
            db.session.rollback()
            return False

    @staticmethod
    def handle_booking_offered_state(user_id, message):
        """
        Handle booking offered state.
        
        After chatbot suggests booking, user is asked if they want to book a consultation.
        
        Args:
            user_id (str): User ID
            message (str): User response (yes/no)
            
        Returns:
            dict: Response with booking link or resume chat
        """
        message_lower = message.lower().strip()
        
        yes_keywords = ['ya', 'yes', 'iya', 'yup', 'baik', 'boleh', 'setuju', 'ok', 'okay', 'oke', 'tertarik', 'ingin']
        no_keywords = ['tidak', 'no', 'nope', 'tidak mau', 'tidak perlu', 'skip', 'nggak', 'tidak tertarik']
        
        for keyword in yes_keywords:
            if keyword in message_lower:
                # User accepts booking offer
                ConversationStateService.set_user_state(user_id, 'normal_chat')
                
                return {
                    'source': 'state',
                    'state': 'booking_offered',
                    'action': 'redirect_to_booking',
                    'message': (
                        'Bagus! Saya akan membimbing Anda untuk membuat jadwal konsultasi. '
                        'Anda dapat memilih dari berbagai layanan yang kami tawarkan dan psikolog berpengalaman kami. '
                        '\n\n'
                        'Untuk membuat booking, silakan klik tombol "Buat Jadwal Baru" di halaman utama atau gunakan menu navigasi. '
                        'Di sana Anda dapat memilih layanan, psikolog, dan waktu yang sesuai dengan kebutuhan Anda.'
                    ),
                    'booking_link': '/booking'
                }
        
        for keyword in no_keywords:
            if keyword in message_lower:
                # User declines booking offer
                ConversationStateService.set_user_state(user_id, 'normal_chat')
                
                return {
                    'source': 'state',
                    'state': 'normal_chat',
                    'action': 'resume_normal_chat',
                    'message': (
                        'Saya mengerti. Anda dapat membuat jadwal konsultasi kapan saja Anda merasa siap. '
                        'Saya akan terus siap membantu menjawab pertanyaan Anda. '
                        'Jika Anda berubah pikiran atau memiliki pertanyaan lain, jangan ragu untuk menghubungi saya.'
                    )
                }
        
        # If response is unclear, reset to normal chat and let other layers handle it (non-blocking)
        ConversationStateService.set_user_state(user_id, 'normal_chat')
        return None

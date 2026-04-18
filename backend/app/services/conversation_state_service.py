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

from app.services.conversation_state_service import ConversationStateService


def offer_booking_to_user(user_id, chatbot_message):
    if user_id:
        ConversationStateService.set_user_state(user_id, 'booking_offered')
    
    return {
        'source': 'chatbot',
        'confidence_score': 0.8,
        'message': chatbot_message,
        'action': 'show_booking_button',
        'state': 'booking_offered'
    }


def suggest_booking_response(user_id):
    return offer_booking_to_user(
        user_id,
        'Berdasarkan yang kamu ceritakan, saya rasa berbicara dengan psikolog profesional dapat membantu kamu mendapatkan dukungan yang lebih mendalam. '
        'Apakah kamu ingin menjadwalkan sesi konsultasi sekarang?'
    )


def reset_to_normal_chat(user_id):
    if user_id:
        ConversationStateService.set_user_state(user_id, 'normal_chat')

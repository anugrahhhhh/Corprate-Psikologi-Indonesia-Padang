from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.chatbot_service import ChatbotService

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/chat', methods=['POST'])
@jwt_required()
def chat():
    data = request.get_json()
    message = data.get('message')
    if not message:
        return jsonify({"msg": "Message is required"}), 400

    user_id = get_jwt_identity()
    response = ChatbotService.process_message(message, user_id=user_id)
    return jsonify({"response": response}), 200

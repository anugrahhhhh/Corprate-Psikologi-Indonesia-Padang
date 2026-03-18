from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.models.user import User
from app.models.booking import Booking
from app.models.knowledge_base import KnowledgeBase
from app.extensions import db

stats_bp = Blueprint('stats', __name__)

@stats_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    claims = get_jwt()
    if claims.get('role') not in ['admin', 'psikolog']:
        return jsonify({"msg": "Access denied"}), 403

    total_users = User.query.count()
    active_bookings = Booking.query.filter(Booking.status.in_(['pending_payment', 'paid', 'confirmed'])).count()

    return jsonify({
        "total_users": total_users if total_users > 0 else 0,
        "chat_sessions": 0,
        "active_bookings": active_bookings if active_bookings > 0 else 0
    }), 200

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt
from app.models.faq import FAQ
from app.extensions import db

faq_bp = Blueprint('faq', __name__)

@faq_bp.route('/faqs', methods=['GET'])
def get_faqs():
    faqs = FAQ.query.all()
    return jsonify([f.to_dict() for f in faqs]), 200

@faq_bp.route('/faqs', methods=['POST'])
@jwt_required()
def create_faq():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengelola FAQ"}), 403
    
    data = request.get_json()
    new_faq = FAQ(
        question=data.get('question'),
        answer=data.get('answer'),
        category=data.get('category', 'umum'),
        is_active=data.get('is_active', True)
    )
    db.session.add(new_faq)
    db.session.commit()
    return jsonify(new_faq.to_dict()), 201

@faq_bp.route('/faqs/<int:id>', methods=['PATCH'])
@jwt_required()
def update_faq(id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Unauthorized"}), 403
    
    faq = FAQ.query.get_or_404(id)
    data = request.get_json()
    
    if 'question' in data: faq.question = data['question']
    if 'answer' in data: faq.answer = data['answer']
    if 'category' in data: faq.category = data['category']
    if 'is_active' in data: faq.is_active = data['is_active']
    
    db.session.commit()
    return jsonify(faq.to_dict()), 200

@faq_bp.route('/faqs/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_faq(id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Unauthorized"}), 403
    
    faq = FAQ.query.get_or_404(id)
    db.session.delete(faq)
    db.session.commit()
    return jsonify({"msg": "FAQ dihapus"}), 200

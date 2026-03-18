from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.models.knowledge_base import KnowledgeBase
from app.extensions import db
from app.middleware.role_required import role_required

kb_bp = Blueprint('kb', __name__)

@kb_bp.route('/kb', methods=['POST'])
@jwt_required()
@role_required(['admin', 'psikolog'])
def create_kb():
    data = request.get_json()
    user_id = get_jwt_identity()
    
    # Defaults to draft
    status = data.get('status', 'draft')
    
    new_kb = KnowledgeBase(
        question_keywords=data.get('question_keywords'),
        answer_content=data.get('answer_content'),
        status=status,
        created_by=user_id
    )
    db.session.add(new_kb)
    db.session.commit()
    return jsonify({"msg": f"Knowledge base entry created with status {status}", "id": new_kb.id}), 201

@kb_bp.route('/kb', methods=['GET'])
@jwt_required()
def get_kb():
    # Only show published to users, but show all to admin/psikolog
    claims = get_jwt()
    if claims.get('role') == 'user':
        kbs = KnowledgeBase.query.filter_by(status='published').all()
    else:
        kbs = KnowledgeBase.query.all()
    
    return jsonify([{
        "id": str(kb.id),
        "question_keywords": kb.question_keywords,
        "answer_content": kb.answer_content,
        "status": kb.status,
        "created_at": kb.created_at.isoformat() if kb.created_at else None
    } for kb in kbs]), 200

@kb_bp.route('/knowledge/<id>/approve', methods=['PUT'])
@jwt_required()
@role_required('psikolog')
def approve_kb(id):
    user_id = get_jwt_identity()
    kb = KnowledgeBase.query.get_or_404(id)
    kb.status = 'published'
    kb.validated_by = user_id
    db.session.commit()
    return jsonify({"msg": "Knowledge base entry approved and published"}), 200

@kb_bp.route('/knowledge/<id>/reject', methods=['PUT'])
@jwt_required()
@role_required('psikolog')
def reject_kb(id):
    kb = KnowledgeBase.query.get_or_404(id)
    kb.status = 'draft'
    db.session.commit()
    return jsonify({"msg": "Knowledge base entry rejected and returned to draft"}), 200

@kb_bp.route('/kb/pending', methods=['GET'])
@jwt_required()
@role_required(['admin', 'psikolog'])
def get_pending_kb():
    kbs = KnowledgeBase.query.filter_by(status='pending').all()
    return jsonify([{
        "id": str(kb.id),
        "question_keywords": kb.question_keywords,
        "answer_content": kb.answer_content,
        "created_at": kb.created_at.isoformat() if kb.created_at else None
    } for kb in kbs]), 200

@kb_bp.route('/kb/<id>/status', methods=['PATCH'])
@jwt_required()
def toggle_kb_status(id):
    claims = get_jwt()
    if claims.get('role') not in ['admin', 'psikolog']:
        return jsonify({"msg": "Unauthorized"}), 403
        
    user_id = get_jwt_identity()
    kb = KnowledgeBase.query.get_or_404(id)
    
    # Toggle status
    if kb.status == 'published':
        kb.status = 'pending'
        kb.validated_by = None
    else:
        kb.status = 'published'
        kb.validated_by = user_id
        
    db.session.commit()
    return jsonify({
        "msg": f"Knowledge base entry status changed to {kb.status}",
        "status": kb.status
    }), 200

@kb_bp.route('/kb/<id>', methods=['DELETE'])
@jwt_required()
@role_required('admin')
def delete_kb(id):
    kb = KnowledgeBase.query.get_or_404(id)
    db.session.delete(kb)
    db.session.commit()
    return jsonify({"msg": "Knowledge base entry deleted"}), 200

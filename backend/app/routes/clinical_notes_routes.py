from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.models.clinical_note import ClinicalNote
from app.models.booking import Booking
from app.extensions import db
from datetime import datetime

clinical_notes_bp = Blueprint('clinical_notes', __name__)


@clinical_notes_bp.route('/psikolog/session/<booking_id>/note', methods=['POST'])
@jwt_required()
def create_clinical_note(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.schedule.psychologist_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    if booking.status not in ['confirmed', 'paid', 'finished', 'pending_payment']:
        return jsonify({"msg": f"Catatan hanya bisa dibuat untuk booking yang aktif. Status saat ini: {booking.status}"}), 400
    
    existing_note = ClinicalNote.query.filter_by(booking_id=booking_id).first()
    if existing_note:
        return jsonify({"msg": "Catatan untuk booking ini sudah ada"}), 400
    
    data = request.get_json()
    
    try:
        note = ClinicalNote(
            booking_id=booking_id,
            psychologist_id=user_id,
            user_id=booking.user_id,
            internal_note=data.get('internal_note'),
            session_summary=data.get('session_summary'),
            follow_up_plan=data.get('follow_up_plan'),
            status=data.get('status', 'ongoing')
        )
        db.session.add(note)
        
        # Auto-update booking status if completed
        if data.get('status') == 'completed':
            booking.status = 'finished'
            booking.completed_at = datetime.utcnow()
            
        db.session.commit()
        
        return jsonify({
            "msg": "Catatan klinis berhasil dibuat",
            "note": note.to_dict(include_private=True)
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 400


@clinical_notes_bp.route('/psikolog/session/<booking_id>/note', methods=['PUT'])
@jwt_required()
def update_clinical_note(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.schedule.psychologist_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    note = ClinicalNote.query.filter_by(booking_id=booking_id).first()
    if not note:
        return jsonify({"msg": "Catatan tidak ditemukan"}), 404
    
    data = request.get_json()
    
    try:
        note.internal_note = data.get('internal_note', note.internal_note)
        note.session_summary = data.get('session_summary', note.session_summary)
        note.follow_up_plan = data.get('follow_up_plan', note.follow_up_plan)
        note.status = data.get('status', note.status)
        note.updated_at = datetime.utcnow()
        
        # Auto-update booking status if completed
        if data.get('status') == 'completed':
            booking.status = 'finished'
            if not booking.completed_at:
                booking.completed_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            "msg": "Catatan klinis berhasil diupdate",
            "note": note.to_dict(include_private=True)
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 400


@clinical_notes_bp.route('/psikolog/session/<booking_id>/note', methods=['GET'])
@jwt_required()
def get_clinical_note_psikolog(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.schedule.psychologist_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    note = ClinicalNote.query.filter_by(booking_id=booking_id).first()
    if not note:
        return jsonify({"msg": "Catatan tidak ditemukan"}), 404
    
    return jsonify(note.to_dict(include_private=True)), 200


@clinical_notes_bp.route('/user/session/<booking_id>/summary', methods=['GET'])
@jwt_required()
def get_session_summary_user(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'user':
        return jsonify({"msg": "Hanya user yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    note = ClinicalNote.query.filter_by(booking_id=booking_id).first()
    if not note:
        return jsonify(None), 200
    
    return jsonify(note.to_dict(include_private=False)), 200


@clinical_notes_bp.route('/admin/session-metadata', methods=['GET'])
@jwt_required()
def get_session_metadata_admin():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    notes = ClinicalNote.query.all()
    
    return jsonify([{
        "id": note.id,
        "booking_id": note.booking_id,
        "psychologist_id": note.psychologist_id,
        "user_id": note.user_id,
        "status": note.status,
        "created_at": note.created_at.isoformat() if note.created_at else None,
        "updated_at": note.updated_at.isoformat() if note.updated_at else None,
    } for note in notes]), 200

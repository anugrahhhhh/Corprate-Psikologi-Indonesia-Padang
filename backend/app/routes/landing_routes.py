from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt
from app.models.landing import LandingSection, LandingService, Advantage, OperationalHour, PlatformSettings
from app.extensions import db
from app.middleware.role_required import role_required
from datetime import datetime

landing_bp = Blueprint('landing', __name__)

# PUBLIC ROUTES
@landing_bp.route('/landing', methods=['GET'])
def get_landing_data():
    try:
        sections = LandingSection.query.filter_by(is_active=True).all()
        services = LandingService.query.filter_by(is_active=True).order_by(LandingService.order_number).all()
        advantages = Advantage.query.filter_by(is_active=True).order_by(Advantage.order_number).all()
        hours = OperationalHour.query.filter_by(is_active=True).order_by(OperationalHour.order_number).all()

        return jsonify({
            "sections": {s.section_name: {
                "title": s.title,
                "subtitle": s.subtitle,
                "content": s.content,
                "cta_text": s.cta_text
            } for s in sections},
            "services": [{
                "id": s.id,
                "title": s.title,
                "description": s.description,
                "icon": s.icon,
                "category": s.category
            } for s in services],
            "advantages": [{
                "id": a.id,
                "title": a.title,
                "description": a.description,
                "icon": a.icon
            } for a in advantages],
            "operational_hours": [{
                "day": h.day,
                "open": h.open_time.strftime('%H:%M') if h.open_time else None,
                "close": h.close_time.strftime('%H:%M') if h.close_time else None,
                "note": h.note
            } for h in hours]
        }), 200
    except Exception as e:
        return jsonify({"msg": str(e)}), 500

# ADMIN ROUTES
@landing_bp.route('/admin/landing/sections', methods=['GET'])
@jwt_required()
@role_required('admin')
def admin_get_sections():
    sections = LandingSection.query.all()
    return jsonify([{
        "id": s.id,
        "section_name": s.section_name,
        "title": s.title,
        "subtitle": s.subtitle,
        "content": s.content,
        "cta_text": s.cta_text,
        "is_active": s.is_active
    } for s in sections]), 200

@landing_bp.route('/admin/landing/sections/<name>', methods=['PUT'])
@jwt_required()
@role_required('admin')
def admin_update_section(name):
    section = LandingSection.query.filter_by(section_name=name).first()
    if not section:
        # Create if not exists for the first time
        section = LandingSection(section_name=name)
        db.session.add(section)
    
    data = request.get_json()
    section.title = data.get('title', section.title)
    section.subtitle = data.get('subtitle', section.subtitle)
    section.content = data.get('content', section.content)
    section.cta_text = data.get('cta_text', section.cta_text)
    section.is_active = data.get('is_active', section.is_active)
    
    db.session.commit()
    return jsonify({"msg": f"Section {name} updated successfully"}), 200

@landing_bp.route('/admin/landing/services', methods=['GET', 'POST'])
@jwt_required()
@role_required('admin')
def admin_services():
    if request.method == 'GET':
        services = LandingService.query.order_by(LandingService.order_number).all()
        return jsonify([{
            "id": s.id,
            "title": s.title,
            "description": s.description,
            "icon": s.icon,
            "category": s.category,
            "is_active": s.is_active,
            "order_number": s.order_number
        } for s in services]), 200
    
    data = request.get_json()
    new_service = LandingService(
        title=data.get('title'),
        description=data.get('description'),
        icon=data.get('icon'),
        category=data.get('category'),
        order_number=data.get('order_number', 0)
    )
    db.session.add(new_service)
    db.session.commit()
    return jsonify({"msg": "Service added", "id": new_service.id}), 201

@landing_bp.route('/admin/landing/services/<id>', methods=['PUT', 'DELETE'])
@jwt_required()
@role_required('admin')
def admin_service_detail(id):
    service = LandingService.query.get_or_404(id)
    if request.method == 'DELETE':
        db.session.delete(service)
        db.session.commit()
        return jsonify({"msg": "Service deleted"}), 200
    
    data = request.get_json()
    service.title = data.get('title', service.title)
    service.description = data.get('description', service.description)
    service.icon = data.get('icon', service.icon)
    service.category = data.get('category', service.category)
    service.is_active = data.get('is_active', service.is_active)
    service.order_number = data.get('order_number', service.order_number)
    
    db.session.commit()
    return jsonify({"msg": "Service updated"}), 200

@landing_bp.route('/admin/landing/hours', methods=['GET', 'PUT'])
@jwt_required()
@role_required('admin')
def admin_hours():
    if request.method == 'GET':
        hours = OperationalHour.query.order_by(OperationalHour.order_number).all()
        return jsonify([{
            "id": h.id,
            "day": h.day,
            "open": h.open_time.strftime('%H:%M') if h.open_time else None,
            "close": h.close_time.strftime('%H:%M') if h.close_time else None,
            "note": h.note,
            "is_active": h.is_active,
            "order_number": h.order_number
        } for h in hours]), 200
    
    data = request.get_json() # Expecting a list of hours
    for h_data in data:
        h = OperationalHour.query.get(h_data['id'])
        if not h: continue
        
        h.is_active = h_data.get('is_active', h.is_active)
        h.note = h_data.get('note', h.note)
        
        if h_data.get('open'):
            h.open_time = datetime.strptime(h_data['open'], '%H:%M').time()
        else:
            h.open_time = None
            
        if h_data.get('close'):
            h.close_time = datetime.strptime(h_data['close'], '%H:%M').time()
        else:
            h.close_time = None
            
    db.session.commit()
    return jsonify({"msg": "Operational hours updated"}), 200

@landing_bp.route('/admin/landing/advantages', methods=['GET', 'POST'])
@jwt_required()
@role_required('admin')
def admin_advantages():
    if request.method == 'GET':
        advs = Advantage.query.order_by(Advantage.order_number).all()
        return jsonify([{
            "id": a.id,
            "title": a.title,
            "description": a.description,
            "icon": a.icon,
            "is_active": a.is_active,
            "order_number": a.order_number
        } for a in advs]), 200
    
    data = request.get_json()
    new_adv = Advantage(
        title=data.get('title'),
        description=data.get('description'),
        icon=data.get('icon'),
        order_number=data.get('order_number', 0)
    )
    db.session.add(new_adv)
    db.session.commit()
    return jsonify({"msg": "Advantage added", "id": new_adv.id}), 201

@landing_bp.route('/admin/landing/advantages/<id>', methods=['PUT', 'DELETE'])
@jwt_required()
@role_required('admin')
def admin_advantage_detail(id):
    adv = Advantage.query.get_or_404(id)
    if request.method == 'DELETE':
        db.session.delete(adv)
        db.session.commit()
        return jsonify({"msg": "Advantage deleted"}), 200
    
    data = request.get_json()
    adv.title = data.get('title', adv.title)
    adv.description = data.get('description', adv.description)
    adv.icon = data.get('icon', adv.icon)
    adv.is_active = data.get('is_active', adv.is_active)
    adv.order_number = data.get('order_number', adv.order_number)
    
    db.session.commit()
    return jsonify({"msg": "Advantage updated"}), 200

@landing_bp.route('/settings', methods=['GET'])
def get_platform_settings():
    try:
        settings = PlatformSettings.query.first()
        if not settings:
            settings = PlatformSettings()
            db.session.add(settings)
            db.session.commit()
        return jsonify(settings.to_dict()), 200
    except Exception as e:
        return jsonify({"msg": str(e)}), 500

@landing_bp.route('/admin/settings', methods=['GET', 'PUT'])
@jwt_required()
@role_required('admin')
def admin_platform_settings():
    try:
        settings = PlatformSettings.query.first()
        if not settings:
            settings = PlatformSettings()
            db.session.add(settings)
            db.session.commit()
        
        if request.method == 'GET':
            return jsonify(settings.to_dict()), 200
        
        data = request.get_json()
        settings.platform_name = data.get('platform_name', settings.platform_name)
        settings.contact_email = data.get('contact_email', settings.contact_email)
        settings.theme = data.get('theme', settings.theme)
        
        db.session.commit()
        return jsonify({
            "msg": "Settings updated successfully",
            "data": settings.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 500

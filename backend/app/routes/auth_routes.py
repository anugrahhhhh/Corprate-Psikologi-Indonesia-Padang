from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required, get_jwt
from app.models.user import User
from app.extensions import db, mail
from flask_mail import Message
from datetime import timedelta
import os
from werkzeug.utils import secure_filename
from google.oauth2 import id_token
from google.auth.transport import requests

auth_bp = Blueprint('auth', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@auth_bp.route('/db-init', methods=['GET'])
def db_init():
    from sqlalchemy import text
    try:
        # Update users table
        try:
            db.session.execute(text("ALTER TABLE users ADD COLUMN profile_picture VARCHAR(255)"))
        except:
            pass
            
        # Robustly update bookings table
        try:
            # First try MySQL way
            db.session.execute(text("ALTER TABLE bookings MODIFY user_id VARCHAR(36) NULL"))
            db.session.execute(text("ALTER TABLE bookings MODIFY psikolog_id VARCHAR(36) NULL"))
        except:
            # If MySQL way fails (likely SQLite), we recreate the table to match model
            try:
                from app.models.booking import Booking
                Booking.__table__.drop(db.engine)
                db.create_all()
                print("Recreated bookings table for SQLite compatibility")
            except Exception as e:
                print(f"Update bookings table error: {e}")
            
        db.session.commit()
        return "Database schema updated", 200
    except Exception as e:
        return str(e), 200

@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        username = data.get('username')
        full_name = data.get('full_name')
        email = data.get('email')
        phone_number = data.get('phone_number')
        password = data.get('password')
        role = data.get('role', 'user')

        if not username or not email or not password:
            return jsonify({"msg": "Missing required fields"}), 400

        if User.query.filter((User.username == username) | (User.email == email)).first():
            return jsonify({"msg": "Username or email already exists"}), 400

        user = User(
            username=username, 
            full_name=full_name,
            email=email, 
            phone_number=phone_number,
            role=role
        )
        user.set_password(password)
        db.session.add(user)
        db.session.commit()

        return jsonify({"msg": "User created successfully"}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": f"Registration error: {str(e)}"}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    identifier = data.get('username') # This is the "identifier" from frontend
    password = data.get('password')

    # Find user by username OR email
    user = User.query.filter((User.username == identifier) | (User.email == identifier)).first()

    if user and user.check_password(password):
        identity = str(user.id)
        additional_claims = {"username": user.username, "role": user.role}
        access_token = create_access_token(identity=identity, additional_claims=additional_claims, expires_delta=timedelta(days=1))
        return jsonify(access_token=access_token, user={
            "id": str(user.id), 
            "username": user.username, 
            "full_name": user.full_name,
            "role": user.role,
            "profile_picture": user.profile_picture
        }), 200

    return jsonify({"msg": "Username/Email atau password salah"}), 401

@auth_bp.route('/google', methods=['POST'])
def google_auth():
    data = request.get_json()
    token = data.get('token')
    
    try:
        # Verify the ID token
        id_info = id_token.verify_oauth2_token(
            token, 
            requests.Request(), 
            current_app.config['GOOGLE_CLIENT_ID']
        )

        google_id = id_info['sub']
        email = id_info['email']
        name = id_info.get('name', email.split('@')[0])

        # Check if user exists
        user = User.query.filter((User.google_id == google_id) | (User.email == email)).first()

        if not user:
            # Create new user
            user = User(
                username=name,
                full_name=name,
                email=email,
                google_id=google_id,
                role='user'
            )
            db.session.add(user)
            db.session.commit()
        else:
            # Update existing user if needed
            modified = False
            if not user.google_id:
                user.google_id = google_id
                modified = True
            
            # If full_name is missing or is "User Node" (though that's a frontend default, 
            # let's ensure the DB has the correct name)
            if not user.full_name:
                user.full_name = name
                modified = True
                
            if modified:
                db.session.commit()

        identity = str(user.id)
        additional_claims = {"username": user.username, "role": user.role}
        access_token = create_access_token(identity=identity, additional_claims=additional_claims, expires_delta=timedelta(days=1))
        
        return jsonify(access_token=access_token, user={
            "id": str(user.id), 
            "username": user.username, 
            "full_name": user.full_name,
            "role": user.role,
            "profile_picture": user.profile_picture
        }), 200

    except ValueError:
        return jsonify({"msg": "Invalid Google token"}), 400
    except Exception as e:
        return jsonify({"msg": str(e)}), 500

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def me():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404
        
    return jsonify({
        "id": str(user.id),
        "username": user.username,
        "full_name": user.full_name,
        "email": user.email,
        "phone_number": user.phone_number,
        "role": user.role,
        "profile_picture": user.profile_picture,
        "created_at": user.created_at.isoformat()
    }), 200

@auth_bp.route('/profile/update', methods=['PATCH'])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404
        
    # Check if this is a multipart request (contains file)
    if 'profile_picture' in request.files:
        file = request.files['profile_picture']
        if file and allowed_file(file.filename):
            filename = secure_filename(f"{user_id}_{file.filename}")
            file.save(os.path.join(current_app.config['UPLOAD_FOLDER'], filename))
            user.profile_picture = filename

    # Update other fields if present (form-data or json)
    if request.form:
        user.full_name = request.form.get('full_name', user.full_name)
        user.email = request.form.get('email', user.email)
        user.phone_number = request.form.get('phone_number', user.phone_number)
        if request.form.get('password'):
            user.set_password(request.form.get('password'))
    elif request.is_json:
        data = request.get_json()
        user.full_name = data.get('full_name', user.full_name)
        user.email = data.get('email', user.email)
        user.phone_number = data.get('phone_number', user.phone_number)
        if data.get('password'):
            user.set_password(data.get('password'))
        
    db.session.commit()
    return jsonify({
        "msg": "Profile updated successfully",
        "user": {
            "id": str(user.id),
            "username": user.username,
            "full_name": user.full_name,
            "email": user.email,
            "phone_number": user.phone_number,
            "role": user.role,
            "profile_picture": user.profile_picture
        }
    }), 200

@auth_bp.route('/users', methods=['GET', 'OPTIONS'])
@jwt_required(optional=True)
def get_users():
    from flask import request
    if request.method == 'OPTIONS':
        return '', 200
    
    claims = get_jwt()
    if not claims or claims.get('role') != 'admin':
        return jsonify({"msg": "Admin access required"}), 403
    
    users = User.query.all()
    return jsonify([{
        "id": str(u.id),
        "username": u.username,
        "full_name": u.full_name,
        "email": u.email,
        "phone_number": u.phone_number,
        "specialization": u.specialization,
        "bio": u.bio,
        "profile_picture": u.profile_picture,
        "is_active": u.is_active,
        "role": u.role,
        "services": [{"id": str(s.id), "name": s.name} for s in u.services],
        "created_at": u.created_at.isoformat()
    } for u in users]), 200

@auth_bp.route('/users', methods=['POST'])
@jwt_required()
def admin_create_user():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Admin access required"}), 403
        
    try:
        data = request.get_json()
        if not data:
            return jsonify({"msg": "Request body is empty"}), 400
            
        username = data.get('username', '').strip()
        full_name = data.get('full_name', '').strip()
        email = data.get('email', '').strip()
        phone_number = data.get('phone_number', '').strip()
        password = data.get('password', '').strip()
        specialization = data.get('specialization', '').strip()
        bio = data.get('bio', '').strip()
        is_active = data.get('is_active', True)
        role = data.get('role', 'user')
        service_ids = data.get('service_ids', [])

        if not username or not full_name or not email or not password:
            return jsonify({"msg": "Username, full name, email, and password are required"}), 400

        if not isinstance(email, str) or '@' not in email:
            return jsonify({"msg": "Email must be a valid email address"}), 400

        if len(password) < 6:
            return jsonify({"msg": "Password must be at least 6 characters"}), 400

        existing_user = User.query.filter((User.username == username) | (User.email == email)).first()
        if existing_user:
            if existing_user.username == username:
                return jsonify({"msg": "Username already exists"}), 400
            else:
                return jsonify({"msg": "Email already exists"}), 400

        user = User(
            username=username, 
            full_name=full_name,
            email=email, 
            phone_number=phone_number,
            specialization=specialization,
            bio=bio,
            is_active=is_active,
            role=role
        )
        user.set_password(password)
        db.session.add(user)
        db.session.flush()
        
        if service_ids:
            from app.models.booking import Service
            services = Service.query.filter(Service.id.in_(service_ids)).all()
            for service in services:
                user.services.append(service)
        
        db.session.commit()

        return jsonify({
            "msg": "User created successfully",
            "user": {
                "id": str(user.id),
                "username": user.username,
                "full_name": user.full_name,
                "email": user.email,
                "phone_number": user.phone_number,
                "specialization": user.specialization,
                "bio": user.bio,
                "is_active": user.is_active,
                "role": user.role,
                "services": [{"id": str(s.id), "name": s.name} for s in user.services],
                "created_at": user.created_at.isoformat()
            }
        }), 201
    except Exception as e:
        db.session.rollback()
        print(f"Error creating user: {str(e)}")
        return jsonify({"msg": f"Error creating user: {str(e)}"}), 500

@auth_bp.route('/users/<user_id>', methods=['GET'])
@jwt_required()
def get_user(user_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Admin access required"}), 403
    
    user = User.query.get(user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404
    
    return jsonify({
        "id": str(user.id),
        "username": user.username,
        "full_name": user.full_name,
        "email": user.email,
        "phone_number": user.phone_number,
        "specialization": getattr(user, 'specialization', ''),
        "bio": getattr(user, 'bio', ''),
        "profile_picture": user.profile_picture,
        "is_active": user.is_active,
        "role": user.role,
        "services": [{"id": str(s.id), "name": s.name} for s in user.services],
        "created_at": user.created_at.isoformat()
    }), 200

@auth_bp.route('/users/<user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Admin access required"}), 403
    
    user = User.query.get(user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404
    
    try:
        # 1. Handle verification references in Payment model (set null instead of cascade)
        from app.models.booking import Payment
        Payment.query.filter(Payment.verified_by == user_id).update({Payment.verified_by: None})
        
        # 2. Handle Article validation/authoring if needed (set null instead of cascade)
        from app.models.article import Article
        Article.query.filter(Article.author_id == user_id).update({Article.author_id: None})
        Article.query.filter(Article.validated_by == user_id).update({Article.validated_by: None})
        
        # Clear many-to-many services
        user.services.clear()
        
        # The following are handled by SQLAlchemy cascade="all, delete-orphan":
        # - schedules
        # - bookings
        # - clinical_notes_as_psychologist
        # - clinical_notes_as_patient
        # - emotion_logs
        
        db.session.delete(user)
        db.session.commit()
        return jsonify({"msg": "User deleted successfully"}), 200
    except Exception as e:
        db.session.rollback()
        print(f"Error deleting user: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"msg": f"Error deleting user: {str(e)}"}), 500

@auth_bp.route('/users/<user_id>', methods=['PUT'])
@jwt_required()
def admin_update_user(user_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Admin access required"}), 403
        
    user = User.query.get(user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404
        
    data = request.get_json()
    
    # Check if username or email is being changed and if it's already taken
    new_username = data.get('username')
    new_email = data.get('email')
    
    if new_username and new_username != user.username:
        if User.query.filter_by(username=new_username).first():
            return jsonify({"msg": "Username already exists"}), 400
        user.username = new_username
        
    if new_email and new_email != user.email:
        if User.query.filter_by(email=new_email).first():
            return jsonify({"msg": "Email already exists"}), 400
        user.email = new_email
        
    user.full_name = data.get('full_name', user.full_name)
    user.phone_number = data.get('phone_number', user.phone_number)
    user.role = data.get('role', user.role)
    user.specialization = data.get('specialization', user.specialization)
    user.bio = data.get('bio', user.bio)
    user.is_active = data.get('is_active', user.is_active)
    
    if data.get('password'):
        user.set_password(data.get('password'))
    
    service_ids = data.get('service_ids')
    if service_ids is not None:
        from app.models.booking import Service
        services = Service.query.filter(Service.id.in_(service_ids)).all()
        user.services = services
        
    db.session.commit()
    
    return jsonify({
        "msg": "User updated successfully",
        "user": {
            "id": str(user.id),
            "username": user.username,
            "full_name": user.full_name,
            "email": user.email,
            "phone_number": user.phone_number,
            "specialization": user.specialization,
            "bio": user.bio,
            "is_active": user.is_active,
            "role": user.role,
            "services": [{"id": str(s.id), "name": s.name} for s in user.services],
            "created_at": user.created_at.isoformat()
        }
    }), 200

@auth_bp.route('/forgot-password', methods=['POST'])
def forgot_password():
    data = request.get_json()
    email = data.get('email')
    user = User.query.filter_by(email=email).first()
    
    if not user:
        return jsonify({"msg": "Email tidak ditemukan"}), 404
        
    # Generate temporary reset token (valid for 15 minutes)
    reset_token = create_access_token(
        identity=str(user.id), 
        additional_claims={"reset_password": True},
        expires_delta=timedelta(minutes=15)
    )
    
    # Send email
    try:
        frontend_url = os.getenv('FRONTEND_URL', 'http://localhost:5173')
        reset_url = f"{frontend_url}/reset-password?token={reset_token}"
        
        html_body = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="color: #1e293b; text-align: center;">Reset Password</h2>
            <p style="color: #64748b; font-size: 16px; line-height: 1.6;">
                Halo {user.full_name or user.username},<br><br>
                Kami menerima permintaan untuk mengatur ulang password akun Anda. Silakan klik tombol di bawah ini untuk melanjutkan:
            </p>
            <div style="text-align: center; margin: 30px 0;">
                <a href="{reset_url}" style="background-color: #1d4ed8; color: white; padding: 14px 28px; text-decoration: none; border-radius: 9999px; font-weight: bold; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em;">
                    Atur Ulang Password
                </a>
            </div>
            <p style="color: #94a3b8; font-size: 13px; text-align: center;">
                Link ini akan kedaluwarsa dalam 15 menit.<br>
                Jika Anda tidak merasa melakukan permintaan ini, silakan abaikan email ini.
            </p>
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 20px 0;">
            <p style="color: #cbd5e1; font-size: 12px; text-align: center;">
                © 2024 Biro Psikologi. Seluruh hak cipta dilindungi.
            </p>
        </div>
        """
        
        msg = Message(
            subject="Reset Password - Biro Psikologi",
            recipients=[email],
            html=html_body
        )
        mail.send(msg)
        return jsonify({"msg": "Link reset password telah dikirim ke email Anda"}), 200
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        # For development, still return token if email fails so user can still test
        if current_app.config.get('FLASK_ENV') == 'development':
             return jsonify({
                "msg": "Gagal mengirim email, tapi token dibuat (Mode Dev)", 
                "reset_token": reset_token,
                "error": str(e)
            }), 200
        return jsonify({"msg": "Gagal mengirim email reset password"}), 500

@auth_bp.route('/reset-password', methods=['POST'])
@jwt_required()
def reset_password():
    claims = get_jwt()
    if not claims.get('reset_password'):
        return jsonify({"msg": "Token tidak valid untuk reset password"}), 400
        
    data = request.get_json()
    new_password = data.get('password')
    
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({"msg": "User tidak ditemukan"}), 404
        
    user.set_password(new_password)
    db.session.commit()
    
    return jsonify({"msg": "Password berhasil diperbarui"}), 200

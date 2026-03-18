from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.models.booking import Service, ServiceSchedule, Booking, Payment, BreakTime
from app.models.user import User
from app.extensions import db
from datetime import datetime, date, time, timedelta

def parse_db_date(val):
    """Safely parse date from DB string or object, guaranteeing a date object"""
    if not val: return None
    if isinstance(val, date) and not isinstance(val, datetime): return val
    if isinstance(val, datetime): return val.date()
    if isinstance(val, str):
        try:
            return datetime.strptime(val.split('T')[0], "%Y-%m-%d").date()
        except:
            return None
    return None

def parse_db_time(val):
    """Safely parse time from DB string or object, guaranteeing a time object"""
    if not val: return None
    if isinstance(val, time): return val
    if isinstance(val, str):
        try:
            # Handle HH:MM:SS or HH:MM
            val = val.split('.')[0] # Remove microseconds if any
            if len(val) > 5:
                return datetime.strptime(val, "%H:%M:%S").time()
            return datetime.strptime(val, "%H:%M").time()
        except:
            return None
    # If it's a datetime object
    if hasattr(val, 'time'):
        return val.time()
    return None

def generate_sessions(schedule, target_date, existing_bookings, session_duration, buffer_duration):
    """Dynamically generate available time slots based on availability, duration, buffer, and breaks."""
    sessions = []
    
    # Ensure target_date is a date object
    target_date = parse_db_date(target_date)
    
    # Start from availability start_time
    current_time = datetime.combine(target_date, parse_db_time(schedule.start_time))
    availability_end = datetime.combine(target_date, parse_db_time(schedule.end_time))
    
    duration = timedelta(minutes=session_duration)
    buffer = timedelta(minutes=buffer_duration)
    
    # Convert breaks to datetime for easy comparison
    breaks = []
    for b in schedule.break_times:
        breaks.append({
            'start': datetime.combine(target_date, parse_db_time(b.break_start)),
            'end': datetime.combine(target_date, parse_db_time(b.break_end))
        })
    
    # Active bookings that block time (Global per psychologist)
    active_bookings = []
    for b in existing_bookings:
        # confirmed, paid, ongoing, completed, pending_payment block time
        if b.status in ['confirmed', 'paid', 'ongoing', 'completed', 'pending_payment']:
            b_buffer = timedelta(minutes=b.service.buffer_minutes if b.service else 15)
            b_date = parse_db_date(b.booking_date)
            b_start_t = parse_db_time(b.start_time)
            b_end_t = parse_db_time(b.end_time)
            
            if b_date and b_start_t and b_end_t:
                active_bookings.append({
                    'start': datetime.combine(b_date, b_start_t),
                    'end': datetime.combine(b_date, b_end_t),
                    'buffer': b_buffer
                })
    
    while current_time + duration <= availability_end:
        session_start = current_time
        session_end = current_time + duration
        
        # Check if session overlaps with any break
        overlaps_break = False
        for br in breaks:
            if session_start < br['end'] and session_end > br['start']:
                overlaps_break = True
                break
        
        if overlaps_break:
            # Move current_time to end of break and continue
            current_time = br['end']
            continue
            
        # Check if session overlaps with any existing booking (including buffer)
        is_booked = False
        for ab in active_bookings:
            # A session is blocked if it overlaps with an existing booking OR its buffer area.
            # AND if the NEW session's buffer area overlaps with an existing booking.
            # robust: max(start1, start2) < min(end1+buf1, end2+buf2)
            ab_end_with_buffer = ab['end'] + ab['buffer']
            session_end_with_buffer = session_end + buffer
            
            if max(session_start, ab['start']) < min(session_end_with_buffer, ab_end_with_buffer):
                is_booked = True
                break
        
        if not is_booked:
            sessions.append({
                "start_time": session_start.strftime("%H:%M"),
                "end_time": session_end.strftime("%H:%M"),
                "available": True
            })
        else:
            sessions.append({
                "start_time": session_start.strftime("%H:%M"),
                "end_time": session_end.strftime("%H:%M"),
                "available": False
            })
            
        # Move current_time forward: end of session + buffer
        current_time = session_end + buffer
        
    return sessions
from sqlalchemy import text
import os
import requests
import base64
from werkzeug.utils import secure_filename
from app.config import Config

booking_bp = Blueprint('booking', __name__)

# ======================== MIDTRANS HELPERS ========================

def get_midtrans_url():
    """URL selector that respects Config and performs prefix validation"""
    is_prod = Config.MIDTRANS_IS_PRODUCTION
    server_key = Config.MIDTRANS_SERVER_KEY
    
    # Validation warning only, don't override explicit Config.MIDTRANS_IS_PRODUCTION
    if is_prod and server_key.startswith('SB-'):
        print(f"DEBUG WARNING: PRODUCTION env active but key '{server_key[:10]}...' looks like a Sandbox key!")
    elif not is_prod and not server_key.startswith('SB-') and server_key.startswith('Mid-server-'):
        print(f"DEBUG WARNING: SANDBOX env active but key '{server_key[:10]}...' looks like a Production key!")
        
    url = "https://app.midtrans.com/snap/v1/transactions" if is_prod else "https://app.sandbox.midtrans.com/snap/v1/transactions"
    print(f"DEBUG: Using Midtrans Env: {'PRODUCTION' if is_prod else 'SANDBOX'} -> {url}")
    return url

def get_midtrans_base_api_url():
    """Helper to get Midtrans API base URL (v2) respecting Config"""
    return "https://api.midtrans.com/v2" if Config.MIDTRANS_IS_PRODUCTION else "https://api.sandbox.midtrans.com/v2"

def get_midtrans_headers():
    """Secure header generator"""
    server_key = Config.MIDTRANS_SERVER_KEY
    if not server_key:
        print("DEBUG ERROR: MIDTRANS_SERVER_KEY is missing!")
        return None
    
    # Ensure key prefix matches environment to avoid 401
    is_prod = Config.MIDTRANS_IS_PRODUCTION
    if not is_prod and not server_key.startswith('SB-') and not server_key.startswith('Mid-server-'):
        print(f"DEBUG WARNING: Server key '{server_key[:10]}...' might not be a Sandbox key!")
    
    auth_string = f"{server_key}:"
    auth_header = base64.b64encode(auth_string.encode()).decode()
    
    return {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": f"Basic {auth_header}"
    }

UPLOAD_FOLDER = 'uploads/payments'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# ======================== USER ENDPOINTS ========================

@booking_bp.route('/services', methods=['GET'])
def get_all_services():
    services = Service.query.filter_by(is_active=True).all()
    return jsonify([s.to_dict() for s in services]), 200

@booking_bp.route('/services/<service_id>/schedules', methods=['GET'])
def get_service_schedules(service_id):
    service = Service.query.get_or_404(service_id)
    
    target_date_str = request.args.get('date', datetime.now().date().isoformat())
    try:
        target_date = datetime.strptime(target_date_str, "%Y-%m-%d").date()
    except ValueError:
        return jsonify({"msg": "Format tanggal tidak valid"}), 400
        
    day_names = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']
    day_of_week = day_names[target_date.weekday()]
    
    # Find psychologists who offer this service
    offering_psychologists = User.query.filter(
        User.role == 'psikolog',
        User.services.any(id=service_id)
    ).all()
    psychologist_ids = [p.id for p in offering_psychologists]
    
    print(f"DEBUG: service_id={service_id}, target_date={target_date}, day_of_week={day_of_week}")
    print(f"DEBUG: offering_psychologists={psychologist_ids}")
    
    if not psychologist_ids:
        return jsonify([]), 200

    from sqlalchemy import or_
    availabilities = ServiceSchedule.query.filter(
        ServiceSchedule.psychologist_id.in_(psychologist_ids),
        ServiceSchedule.is_active == True,
        or_(
            ServiceSchedule.specific_date == target_date,
            ServiceSchedule.day_of_week == day_of_week
        )
    ).all()
    
    print(f"DEBUG: Found {len(availabilities)} availabilities")
    for a in availabilities:
        print(f"DEBUG: Avail ID={a.id}, Day={a.day_of_week}, Date={a.specific_date}")
    
    result = []
    for avail in availabilities:
        # Get ALL existing bookings for this psychologist on this date (regardless of service)
        existing_bookings = Booking.query.filter(
            Booking.psychologist_id == avail.psychologist_id,
            Booking.booking_date == target_date,
            Booking.status.notin_(['cancelled', 'rejected', 'expired'])
        ).all()
        
        # Use service duration and buffer
        sessions = generate_sessions(
            avail, 
            target_date, 
            existing_bookings, 
            service.duration_minutes, 
            service.buffer_minutes
        )
        
        avail_dict = avail.to_dict()
        avail_dict['generated_sessions'] = sessions
        
        # Add psychologist info
        psych = User.query.get(avail.psychologist_id)
        if psych:
            avail_dict['psychologist'] = {
                'id': psych.id,
                'full_name': psych.full_name,
                'profile_picture': psych.profile_picture
            }
            
        result.append(avail_dict)
    
    return jsonify(result), 200

@booking_bp.route('/psychologists', methods=['GET'])
def get_psychologists():
    service_id = request.args.get('service_id')
    
    if not service_id:
        psikolog_list = User.query.filter_by(role='psikolog', is_active=True).all()
    else:
        from app.models.user import psychologist_services
        psikolog_list = User.query.filter(
            User.role == 'psikolog',
            User.is_active == True,
            User.services.any(id=service_id)
        ).all()
    
    return jsonify([{
        'id': p.id,
        'username': p.username,
        'full_name': p.full_name,
        'profile_picture': p.profile_picture
    } for p in psikolog_list]), 200

@booking_bp.route('/bookings', methods=['POST'])
@jwt_required()
def create_booking():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    service_id = data.get('service_id')
    schedule_id = data.get('schedule_id')
    booking_date_str = data.get('booking_date')
    start_time_str = data.get('start_time')
    end_time_str = data.get('end_time')
    
    if not all([service_id, schedule_id, booking_date_str, start_time_str, end_time_str]):
        return jsonify({"msg": "Data booking tidak lengkap"}), 400
    
    try:
        booking_date = datetime.strptime(booking_date_str, "%Y-%m-%d").date()
        start_time = datetime.strptime(start_time_str, "%H:%M").time()
        end_time = datetime.strptime(end_time_str, "%H:%M").time()
    except ValueError:
        return jsonify({"msg": "Format tanggal atau waktu tidak valid"}), 400

    service = Service.query.get_or_404(service_id)
    schedule = ServiceSchedule.query.get_or_404(schedule_id)
    psychologist_id = schedule.psychologist_id
    
    # 🔒 PSYCHOLOGIST ROW LOCK (Prevent concurrent bookings for same psychologist)
    psych_lock = User.query.filter_by(id=psychologist_id).with_for_update().first()
    if not psych_lock:
        return jsonify({"msg": "Psikolog tidak ditemukan atau sedang sibuk"}), 404
        
    # Verify psychologist offers this service
    if service not in psych_lock.services:
        return jsonify({"msg": "Layanan ini tidak tersedia untuk psikolog tersebut"}), 400
    
    # 6️⃣ VALIDASI ANTI-OVERLAP (WAJIB) with Global Psychologist Buffer
    # We must use the duration and buffer from the selected service
    new_duration = service.duration_minutes
    new_buffer = service.buffer_minutes
    
    # Convert new booking times to datetime for comparison
    new_start = datetime.combine(booking_date, start_time)
    new_end = datetime.combine(booking_date, end_time)
    
    new_end_with_buffer = new_end + timedelta(minutes=new_buffer)
    
    # Use database locking for atomic operation
    # Select ALL existing active bookings for the same psychologist and date
    overlapping = Booking.query.filter(
        Booking.psychologist_id == psychologist_id,
        Booking.booking_date == booking_date,
        Booking.status.in_(['confirmed', 'paid', 'ongoing', 'completed', 'pending_payment'])
    ).with_for_update().all()
    
    for b in overlapping:
        b_date = parse_db_date(b.booking_date)
        b_start_t = parse_db_time(b.start_time)
        b_end_t = parse_db_time(b.end_time)
        
        if not all([b_date, b_start_t, b_end_t]):
            continue
            
        b_start = datetime.combine(b_date, b_start_t)
        b_end = datetime.combine(b_date, b_end_t)
        
        # Each existing booking has its own buffer from its service
        b_buffer_min = b.service.buffer_minutes if b.service else 15
        b_end_with_buffer = b_end + timedelta(minutes=b_buffer_min)
        
        # Symmetrical overlap check including both buffers
        if max(new_start, b_start) < min(new_end_with_buffer, b_end_with_buffer):
            return jsonify({"msg": "Waktu sudah dipesan atau dalam masa buffer layanan lain"}), 400
            
    # Check if within psychologist's availability
    avail_start = datetime.combine(booking_date, parse_db_time(schedule.start_time))
    avail_end = datetime.combine(booking_date, parse_db_time(schedule.end_time))
    if new_start < avail_start or new_end > avail_end:
        return jsonify({"msg": "Waktu di luar jam operasional psikolog"}), 400
        
    # Check if overlaps with breaks
    for br in schedule.break_times:
        br_start = datetime.combine(booking_date, parse_db_time(br.break_start))
        br_end = datetime.combine(booking_date, parse_db_time(br.break_end))
        if new_start < br_end and new_end > br_start:
            return jsonify({"msg": "Waktu bentrok dengan jam istirahat psikolog"}), 400

    try:
        # Implement 50% DP for payment
        total_price = float(service.price)
        dp_amount = int(total_price * 0.5)
        remaining_amount = total_price - dp_amount
        
        booking = Booking(
            user_id=user_id,
            schedule_id=schedule_id,
            psychologist_id=psychologist_id,
            service_id=service_id,
            booking_date=booking_date,
            start_time=start_time,
            end_time=end_time,
            total_price=total_price,
            dp_amount=dp_amount,
            remaining_amount=remaining_amount,
            status='pending_payment',
            dp_deadline=datetime.now() + timedelta(days=1),
            payment_deadline=datetime.now() + timedelta(days=3)
        )
        db.session.add(booking)
        db.session.commit()
        
        # Midtrans Integration (Refactored)
        midtrans_url = get_midtrans_url()
        headers = get_midtrans_headers()
        
        if not headers:
            print("WARNING: Midtrans headers failed to generate. Check MIDTRANS_SERVER_KEY in .env")
        else:
            user = User.query.get(user_id)
            full_name = user.full_name if user.full_name else user.username
            email = user.email if user.email else f"{user.username}@example.com"
            unique_order_id = f"INV-{int(datetime.now().timestamp())}-{booking.id[:4]}"
            booking.midtrans_order_id = unique_order_id
            
            payload = {
                "transaction_details": {
                    "order_id": unique_order_id,
                    "gross_amount": int(dp_amount)
                },
                "customer_details": {
                    "first_name": full_name,
                    "email": email
                },
                "item_details": [{
                    "id": str(service.id),
                    "price": int(dp_amount),
                    "quantity": 1,
                    "name": f"DP (50%) - {service.name}"[:50]
                }]
            }
            
            try:
                mid_response = requests.post(midtrans_url, json=payload, headers=headers, timeout=15)
                if mid_response.status_code == 201:
                    booking.midtrans_token = mid_response.json().get('token')
                    db.session.commit()
                else:
                    print(f"DEBUG: Midtrans Error ({mid_response.status_code}): {mid_response.text}")
            except Exception as e:
                print(f"DEBUG: Midtrans Request Exception: {str(e)}")
        
        return jsonify({
            "msg": "Booking berhasil dibuat",
            "booking": booking.to_dict(include_payments=True)
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 400

@booking_bp.route('/bookings/midtrans/notification', methods=['POST'])
def midtrans_notification():
    data = request.get_json()
    order_id = data.get('order_id')
    transaction_status = data.get('transaction_status')
    fraud_status = data.get('fraud_status')
    transaction_id = data.get('transaction_id')
    payment_type = data.get('payment_type')
    
    # Simple check for booking ID using midtrans_order_id
    booking = Booking.query.filter_by(midtrans_order_id=order_id).first()
    if not booking:
        # Fallback to booking ID if midtrans_order_id is not found
        booking = Booking.query.get(order_id)
        
    if not booking:
        return jsonify({"msg": "Booking tidak ditemukan"}), 404
        
    status_updated = False
    if transaction_status == 'capture':
        if fraud_status == 'accept':
            booking.status = 'confirmed' # Auto-confirm on payment
            status_updated = True
    elif transaction_status == 'settlement':
        booking.status = 'confirmed' # Auto-confirm on payment
        status_updated = True
    elif transaction_status in ['cancel', 'deny']:
        booking.status = 'cancelled'
        status_updated = True
    elif transaction_status == 'expire':
        booking.status = 'expired'
        status_updated = True
    elif transaction_status == 'pending':
        booking.status = 'pending_payment'
        status_updated = True
        
    if status_updated:
        # Create payment record automatically
        payment = Payment.query.filter_by(midtrans_transaction_id=transaction_id).first()
        if not payment:
            payment = Payment(
                booking_id=booking.id,
                schedule_id=booking.schedule_id,
                payment_type='dp', # Assuming initial payment is DP
                amount=float(data.get('gross_amount', booking.dp_amount)),
                status='verified',
                midtrans_transaction_id=transaction_id,
                payment_method=payment_type,
                verified_at=datetime.now()
            )
            db.session.add(payment)
        else:
            payment.status = 'verified'
            payment.verified_at = datetime.now()
            
        db.session.commit()
    
    return jsonify({"msg": "OK"}), 200

@booking_bp.route('/bookings/my', methods=['GET'])
@jwt_required()
def get_my_bookings():
    user_id = get_jwt_identity()
    bookings = Booking.query.filter_by(user_id=user_id).order_by(
        Booking.created_at.desc()
    ).all()
    
    # Auto-healing: Sync with Midtrans if status is still pending
    headers = get_midtrans_headers()
    if not headers:
        return jsonify([b.to_dict(include_payments=True) for b in bookings]), 200
    
    updated = False
    for b in bookings:
        if b.status == 'pending_payment' and b.midtrans_order_id:
            try:
                # Use order_id to check status
                base_url = get_midtrans_base_api_url()
                status_url = f"{base_url}/{b.midtrans_order_id}/status"
                
                print(f"DEBUG SYNC: Checking status for {b.midtrans_order_id} via {status_url}")
                resp = requests.get(status_url, headers=headers, timeout=5)
                
                if resp.status_code == 200:
                    data = resp.json()
                    status = data.get('transaction_status')
                    print(f"DEBUG SYNC: {b.midtrans_order_id} status is '{status}'")
                    
                    if status in ['settlement', 'capture']:
                        b.status = 'confirmed' # Auto-confirm on sync
                        updated = True
                    elif status in ['cancel', 'deny']:
                        b.status = 'cancelled'
                        updated = True
                    elif status == 'expire':
                        b.status = 'expired'
                        updated = True
                    
                    if updated and status in ['settlement', 'capture']:
                        # Add payment record if missing
                        payment_exists = any(p.midtrans_transaction_id == data.get('transaction_id') for p in b.payments)
                        if not payment_exists:
                            payment = Payment(
                                booking_id=b.id,
                                schedule_id=b.schedule_id,
                                payment_type='dp',
                                amount=float(data.get('gross_amount', b.dp_amount)),
                                status='verified',
                                midtrans_transaction_id=data.get('transaction_id'),
                                payment_method=data.get('payment_type'),
                                verified_at=datetime.now()
                            )
                            db.session.add(payment)
                elif resp.status_code == 401:
                    print(f"DEBUG SYNC ERROR: 401 Unauthorized for {b.midtrans_order_id}. Check Server Key and Env!")
                elif resp.status_code == 404:
                    print(f"DEBUG SYNC: {b.midtrans_order_id} not found in Midtrans.")
                else:
                    print(f"DEBUG SYNC ERROR: HTTP {resp.status_code} - {resp.text}")
                    
            except Exception as e:
                print(f"Auto-sync failed for {b.id}: {str(e)}")
    
    if updated:
        db.session.commit()
        
    return jsonify([b.to_dict(include_payments=True) for b in bookings]), 200

@booking_bp.route('/bookings/<booking_id>', methods=['GET'])
@jwt_required()
def get_booking_detail(booking_id):
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    return jsonify(booking.to_dict(include_payments=True)), 200

@booking_bp.route('/bookings/<booking_id>/cancel', methods=['POST'])
@jwt_required()
def cancel_booking(booking_id):
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    if booking.status in ['finished', 'cancelled']:
        return jsonify({"msg": "Booking tidak bisa dibatalkan"}), 400
    
    data = request.get_json()
    booking.status = 'cancelled'
    booking.cancellation_reason = data.get('reason', '')
    booking.cancelled_at = datetime.now()
    db.session.commit()
    
    return jsonify({"msg": "Booking dibatalkan", "booking": booking.to_dict()}), 200

@booking_bp.route('/bookings/<booking_id>/payment-token', methods=['GET'])
@jwt_required()
def get_payment_token(booking_id):
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    if booking.status != 'pending_payment':
        return jsonify({"msg": "Booking sudah dibayar atau dibatalkan"}), 400
    
    # Selalu buat token baru untuk menghindari error environment mismatch (Production vs Sandbox)
    # if booking.midtrans_token:
    #     return jsonify({"token": booking.midtrans_token}), 200
    
    # Generate new token
    try:
        midtrans_url = get_midtrans_url()
        headers = get_midtrans_headers()
        
        if not headers:
            return jsonify({"success": False, "msg": "MIDTRANS_SERVER_KEY tidak valid"}), 200
            
        user = User.query.get(user_id)
        service = booking.service
        
        # Fallback for customer details to avoid Midtrans validation errors
        full_name = user.full_name if (user.full_name and len(user.full_name) > 1) else user.username
        email = user.email if (user.email and "@" in user.email) else f"{user.username}@example.com"
        
        # Reuse existing order_id if exists to keep sync stable, otherwise generate new
        if booking.midtrans_order_id:
            unique_order_id = booking.midtrans_order_id
        else:
            unique_order_id = f"INV-{int(datetime.now().timestamp())}-{booking.id[:4]}"
            booking.midtrans_order_id = unique_order_id
        
        payload = {
            "transaction_details": {
                "order_id": unique_order_id,
                "gross_amount": int(booking.dp_amount)
            },
            "customer_details": {
                "first_name": full_name,
                "email": email
            },
            "item_details": [{
                "id": str(service.id)[:50],
                "price": int(booking.dp_amount),
                "quantity": 1,
                "name": f"DP (50%) - {service.name}"[:50]
            }],
            "usage_limit": 1 
        }
        
        print(f"DEBUG: Requesting token via {midtrans_url}")
        mid_response = requests.post(midtrans_url, json=payload, headers=headers, timeout=15)
        
        if mid_response.status_code == 201:
            token = mid_response.json().get('token')
            booking.midtrans_token = token
            db.session.commit()
            return jsonify({"token": token, "success": True, "order_id": unique_order_id}), 200
        else:
            error_data = mid_response.json() if mid_response.text else {"error_messages": ["Unknown Midtrans Error"]}
            print(f"DEBUG: Midtrans Error ({mid_response.status_code}): {error_data}")
            return jsonify({
                "success": False,
                "msg": error_data.get('error_messages', ["Gagal otentikasi"])[0],
                "details": error_data.get('error_messages', [])
            }), 200
            
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "msg": f"Internal Server Error: {str(e)}"}), 200

# ======================== PAYMENT ENDPOINTS ========================

@booking_bp.route('/payments/<booking_id>/upload', methods=['POST'])
@jwt_required()
def upload_payment_proof(booking_id):
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    if 'file' not in request.files:
        return jsonify({"msg": "File harus diupload"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"msg": "File harus dipilih"}), 400
    
    try:
        amount = float(request.form.get('amount', 0))
        payment_type = request.form.get('payment_type', 'dp')
        
        if amount <= 0:
            return jsonify({"msg": "Nominal harus lebih dari 0"}), 400
        
        if payment_type not in ['dp', 'final']:
            return jsonify({"msg": "Tipe pembayaran tidak valid"}), 400
        
        filename = secure_filename(f"{booking_id}_{payment_type}_{datetime.now().timestamp()}.{file.filename.split('.')[-1]}")
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(file_path)
        
        payment = Payment(
            booking_id=booking_id,
            schedule_id=booking.schedule_id,
            payment_type=payment_type,
            amount=amount,
            status='pending',
            proof_file_path=file_path
        )
        db.session.add(payment)
        
        db.session.commit()
        
        return jsonify({
            "msg": "Bukti pembayaran berhasil diupload",
            "payment": payment.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 400

@booking_bp.route('/payments/<payment_id>', methods=['GET'])
@jwt_required()
def get_payment_detail(payment_id):
    payment = Payment.query.get_or_404(payment_id)
    
    user_id = get_jwt_identity()
    if payment.booking.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    return jsonify(payment.to_dict()), 200

# ======================== PSIKOLOG ENDPOINTS ========================

@booking_bp.route('/psikolog/services', methods=['GET', 'POST'])
@jwt_required()
def psikolog_manage_services():
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    if request.method == 'POST':
        data = request.get_json()
        
        required_fields = ['name', 'description', 'duration_minutes', 'price']
        if not all(data.get(f) for f in required_fields):
            return jsonify({"msg": "Semua field harus diisi"}), 400
        
        service = Service(
            name=data.get('name'),
            description=data.get('description'),
            duration_minutes=int(data.get('duration_minutes')),
            price=float(data.get('price')),
            is_active=data.get('is_active', True)
        )
        db.session.add(service)
        db.session.commit()
        
        return jsonify({
            "msg": "Layanan berhasil dibuat",
            "service": service.to_dict()
        }), 201
    
    services = Service.query.all()
    return jsonify([s.to_dict() for s in services]), 200

@booking_bp.route('/psikolog/services/<service_id>', methods=['PUT', 'DELETE'])
@jwt_required()
def psikolog_update_service(service_id):
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    service = Service.query.get_or_404(service_id)
    
    if request.method == 'DELETE':
        db.session.delete(service)
        db.session.commit()
        return jsonify({"msg": "Layanan dihapus"}), 200
    
    data = request.get_json()
    service.name = data.get('name', service.name)
    service.description = data.get('description', service.description)
    service.duration_minutes = int(data.get('duration_minutes', service.duration_minutes))
    service.price = float(data.get('price', service.price))
    service.is_active = data.get('is_active', service.is_active)
    
    db.session.commit()
    return jsonify({"msg": "Layanan diupdate", "service": service.to_dict()}), 200

@booking_bp.route('/psikolog/schedules', methods=['GET', 'POST'])
@jwt_required()
def psikolog_manage_schedules():
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    
    if request.method == 'POST':
        data = request.get_json()
        
        required_fields = ['start_time', 'end_time']
        if not all(data.get(f) for f in required_fields):
            return jsonify({"msg": "Field start_time dan end_time wajib diisi"}), 400
        
        try:
            specific_date = None
            if data.get('specific_date'):
                specific_date = datetime.strptime(data.get('specific_date'), "%Y-%m-%d").date()
            
            day_of_week = data.get('day_of_week')
            if not specific_date and not day_of_week:
                return jsonify({"msg": "Pilih salah satu: Tanggal spesifik atau Hari"}), 400

            start_time = datetime.strptime(data.get('start_time'), "%H:%M").time()
            end_time = datetime.strptime(data.get('end_time'), "%H:%M").time()
            
            if end_time <= start_time:
                return jsonify({"msg": "Jam selesai harus lebih besar dari jam mulai"}), 400
            
            schedule = ServiceSchedule(
                psychologist_id=user_id,
                specific_date=specific_date,
                day_of_week=day_of_week,
                start_time=start_time,
                end_time=end_time,
                is_active=data.get('is_active', True)
            )
            db.session.add(schedule)
            db.session.flush() # Get ID for break times
            
            # Handle Break Times
            break_times_data = data.get('break_times', [])
            for bt in break_times_data:
                bt_start = datetime.strptime(bt.get('start'), "%H:%M").time()
                bt_end = datetime.strptime(bt.get('end'), "%H:%M").time()
                new_break = BreakTime(
                    availability_id=schedule.id,
                    break_start=bt_start,
                    break_end=bt_end
                )
                db.session.add(new_break)
                
            db.session.commit()
            
            return jsonify({
                "msg": "Jadwal berhasil dibuat",
                "schedule": schedule.to_dict()
            }), 201
            
        except ValueError as e:
            return jsonify({"msg": f"Format tanggal/waktu tidak valid: {str(e)}"}), 400
    
    schedules = ServiceSchedule.query.filter_by(psychologist_id=user_id).order_by(
        ServiceSchedule.specific_date, ServiceSchedule.start_time
    ).all()
    
    return jsonify([s.to_dict() for s in schedules]), 200

@booking_bp.route('/psikolog/schedules/<schedule_id>', methods=['PUT', 'DELETE'])
@jwt_required()
def psikolog_update_schedule(schedule_id):
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    schedule = ServiceSchedule.query.get_or_404(schedule_id)
    
    if schedule.psychologist_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    if request.method == 'DELETE':
        db.session.delete(schedule)
        db.session.commit()
        return jsonify({"msg": "Jadwal dihapus"}), 200
    
    data = request.get_json()
    try:
        if data.get('specific_date'):
            schedule.specific_date = datetime.strptime(data.get('specific_date'), "%Y-%m-%d").date()
        if data.get('day_of_week'):
            schedule.day_of_week = data.get('day_of_week')
        if data.get('start_time'):
            schedule.start_time = datetime.strptime(data.get('start_time'), "%H:%M").time()
        if data.get('end_time'):
            schedule.end_time = datetime.strptime(data.get('end_time'), "%H:%M").time()
        
        if schedule.end_time <= schedule.start_time:
            return jsonify({"msg": "Jam selesai harus lebih besar dari jam mulai"}), 400
        
        schedule.is_active = data.get('is_active', schedule.is_active)
        
        # Handle Break Times if provided
        if 'break_times' in data:
            # Clear existing
            for bt in schedule.break_times:
                db.session.delete(bt)
            
            for bt in data.get('break_times', []):
                bt_start = datetime.strptime(bt.get('start'), "%H:%M").time()
                bt_end = datetime.strptime(bt.get('end'), "%H:%M").time()
                new_break = BreakTime(
                    availability_id=schedule.id,
                    break_start=bt_start,
                    break_end=bt_end
                )
                db.session.add(new_break)
        
        db.session.commit()
        return jsonify({"msg": "Jadwal diupdate", "schedule": schedule.to_dict()}), 200
        
    except ValueError as e:
        return jsonify({"msg": f"Format tidak valid: {str(e)}"}), 400

@booking_bp.route('/psikolog/bookings', methods=['GET'])
@jwt_required()
def psikolog_view_bookings():
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    status_filter = request.args.get('status')
    
    # Directly filter by psychologist_id on Booking
    query = Booking.query.filter(
        Booking.psychologist_id == user_id
    )
    
    if status_filter:
        query = query.filter_by(status=status_filter)
        
    bookings = query.order_by(Booking.created_at.desc()).all()
    
    return jsonify([b.to_dict(include_payments=True) for b in bookings]), 200

@booking_bp.route('/psikolog/bookings/<booking_id>/confirm', methods=['POST'])
@jwt_required()
def psikolog_confirm_booking(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'psikolog':
        return jsonify({"msg": "Hanya psikolog yang dapat mengakses"}), 403
    
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)
    
    # Check if this booking belongs to this psychologist
    if booking.psychologist_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403
    
    if booking.status == 'confirmed':
        return jsonify({"msg": "Booking sudah dikonfirmasi", "booking": booking.to_dict()}), 200
        
    if booking.status != 'paid':
        if booking.status == 'pending_payment':
            return jsonify({"msg": "Booking belum dibayar, tidak bisa dikonfirmasi"}), 400
        return jsonify({"msg": f"Booking dengan status {booking.status} tidak bisa dikonfirmasi"}), 400
    
    booking.status = 'confirmed'
    db.session.commit()
    
    return jsonify({
        "msg": "Booking berhasil dikonfirmasi",
        "booking": booking.to_dict()
    }), 200

# ======================== ADMIN ENDPOINTS ========================

@booking_bp.route('/admin/services', methods=['GET'])
@jwt_required()
def admin_view_services():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    services = Service.query.all()
    return jsonify([s.to_dict() for s in services]), 200

@booking_bp.route('/admin/services', methods=['POST'])
@jwt_required()
def admin_create_service():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    data = request.get_json()
    service = Service(
        name=data.get('name'),
        description=data.get('description'),
        duration_minutes=data.get('duration_minutes', 60),
        buffer_minutes=data.get('buffer_minutes', 15),
        price=data.get('price', 0),
        is_active=data.get('is_active', True)
    )
    db.session.add(service)
    db.session.commit()
    return jsonify(service.to_dict()), 201

@booking_bp.route('/admin/services/<service_id>', methods=['PUT'])
@jwt_required()
def admin_update_service(service_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    service = Service.query.get_or_404(service_id)
    data = request.get_json()
    
    service.name = data.get('name', service.name)
    service.description = data.get('description', service.description)
    service.duration_minutes = data.get('duration_minutes', service.duration_minutes)
    service.buffer_minutes = data.get('buffer_minutes', service.buffer_minutes)
    service.price = data.get('price', service.price)
    service.is_active = data.get('is_active', service.is_active)
    
    db.session.commit()
    return jsonify(service.to_dict()), 200

@booking_bp.route('/admin/services/<service_id>', methods=['DELETE'])
@jwt_required()
def admin_delete_service(service_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    try:
        service = Service.query.get_or_404(service_id)
        
        # Deleting the service will cascade to schedules and bookings
        # which in turn will cascade to payments and clinical notes.
        db.session.delete(service)
        db.session.commit()
        return jsonify({"msg": "Layanan dihapus"}), 200
    except Exception as e:
        db.session.rollback()
        print(f"Error deleting service: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"msg": f"Gagal menghapus layanan: {str(e)}"}), 500

@booking_bp.route('/admin/psychologists', methods=['GET'])
@jwt_required()
def admin_view_psychologists():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    psychologists = User.query.filter_by(role='psikolog').all()
    return jsonify([{
        'id': str(p.id),
        'username': p.username,
        'full_name': p.full_name,
        'specialization': getattr(p, 'specialization', None),
        'is_active': getattr(p, 'is_active', True),
        'services': []
    } for p in psychologists]), 200

@booking_bp.route('/admin/psychologists', methods=['POST'])
@jwt_required()
def admin_create_psychologist():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    data = request.get_json()
    user = User(
        username=data.get('name', '').lower().replace(' ', '_'),
        full_name=data.get('name'),
        email=data.get('email', f"{data.get('name', '').lower().replace(' ', '_')}@psikolog.id"),
        role='psikolog'
    )
    user.set_password('psikolog123')
    db.session.add(user)
    db.session.commit()
    return jsonify({'msg': 'Psikolog ditambahkan'}), 201

@booking_bp.route('/admin/psychologists/<psych_id>', methods=['PUT'])
@jwt_required()
def admin_update_psychologist(psych_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    psychologist = User.query.get_or_404(psych_id)
    data = request.get_json()
    
    psychologist.full_name = data.get('name', psychologist.full_name)
    if hasattr(psychologist, 'specialization'):
        psychologist.specialization = data.get('specialization', psychologist.specialization)
    
    db.session.commit()
    return jsonify({'msg': 'Psikolog diupdate'}), 200

@booking_bp.route('/admin/psychologists/<psych_id>', methods=['DELETE'])
@jwt_required()
def admin_delete_psychologist(psych_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    try:
        psychologist = User.query.get_or_404(psych_id)
        
        Booking.query.filter_by(user_id=psych_id).delete()
        
        schedules = ServiceSchedule.query.filter_by(psychologist_id=psych_id).all()
        for schedule in schedules:
            Booking.query.filter_by(schedule_id=schedule.id).delete()
            schedule.payments.clear()
            schedule.bookings.clear()
        
        ServiceSchedule.query.filter_by(psychologist_id=psych_id).delete()
        
        from app.models.booking import Payment
        Payment.query.filter(Payment.verified_by == psych_id).update({Payment.verified_by: None})
        
        psychologist.services.clear()
        
        db.session.delete(psychologist)
        db.session.commit()
        return jsonify({'msg': 'Psikolog dihapus'}), 200
    except Exception as e:
        db.session.rollback()
        print(f"Error deleting psychologist: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'msg': f'Gagal menghapus psikolog: {str(e)}'}), 500

@booking_bp.route('/admin/psychologists/<psych_id>/schedules', methods=['GET'])
@jwt_required()
def admin_get_psychologist_schedules(psych_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    schedules = ServiceSchedule.query.filter_by(psychologist_id=psych_id).all()
    return jsonify([s.to_dict() for s in schedules]), 200

@booking_bp.route('/admin/psychologists/<psych_id>/schedules', methods=['POST'])
@jwt_required()
def admin_create_psychologist_schedule(psych_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    User.query.get_or_404(psych_id)
    data = request.get_json()
    
    try:
        day_of_week = data.get('day_of_week')
        start_time_str = data.get('start_time')
        end_time_str = data.get('end_time')
        
        if not day_of_week or not start_time_str or not end_time_str:
            return jsonify({"msg": "Hari, jam mulai, dan jam selesai harus diisi"}), 400
        
        start_time = datetime.strptime(start_time_str, '%H:%M').time()
        end_time = datetime.strptime(end_time_str, '%H:%M').time()
        
        if start_time >= end_time:
            return jsonify({"msg": "Jam mulai harus lebih kecil dari jam selesai"}), 400
        
        schedule = ServiceSchedule(
            psychologist_id=psych_id,
            day_of_week=day_of_week,
            start_time=start_time,
            end_time=end_time,
            is_active=data.get('is_active', True)
        )
        db.session.add(schedule)
        db.session.flush() # Get schedule.id

        # Handle break times
        break_times_data = data.get('break_times', [])
        for bt in break_times_data:
            new_break = BreakTime(
                availability_id=schedule.id,
                break_start=datetime.strptime(bt['break_start'], '%H:%M').time(),
                break_end=datetime.strptime(bt['break_end'], '%H:%M').time()
            )
            db.session.add(new_break)

        db.session.commit()
        return jsonify(schedule.to_dict()), 201
    except ValueError as e:
        db.session.rollback()
        print(f"ValueError in POST schedule: {str(e)}")
        return jsonify({"msg": f"Format data tidak valid: {str(e)}"}), 400
    except Exception as e:
        db.session.rollback()
        print(f"Exception in POST schedule: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"msg": f"Error: {str(e)}"}), 500

@booking_bp.route('/admin/schedules/<schedule_id>', methods=['PUT'])
@jwt_required()
def admin_update_schedule(schedule_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    schedule = ServiceSchedule.query.get_or_404(schedule_id)
    data = request.get_json()
    
    try:
        if 'day_of_week' in data:
            schedule.day_of_week = data.get('day_of_week')
        
        if 'start_time' in data:
            start_time_str = data.get('start_time')
            schedule.start_time = datetime.strptime(start_time_str, '%H:%M').time()
        
        if 'end_time' in data:
            end_time_str = data.get('end_time')
            schedule.end_time = datetime.strptime(end_time_str, '%H:%M').time()
        
        if 'is_active' in data:
            schedule.is_active = data.get('is_active', True)
        
        if 'break_times' in data:
            # Clear existing break times
            BreakTime.query.filter_by(availability_id=schedule.id).delete()
            
            # Add new break times
            for bt in data.get('break_times', []):
                new_break = BreakTime(
                    availability_id=schedule.id,
                    break_start=datetime.strptime(bt['break_start'], '%H:%M').time(),
                    break_end=datetime.strptime(bt['break_end'], '%H:%M').time()
                )
                db.session.add(new_break)
        
        if schedule.start_time >= schedule.end_time:
            return jsonify({"msg": "Jam mulai harus lebih kecil dari jam selesai"}), 400
        
        db.session.commit()
        return jsonify(schedule.to_dict()), 200
    except ValueError as e:
        db.session.rollback()
        print(f"ValueError in PUT schedule: {str(e)}")
        return jsonify({"msg": f"Format data tidak valid: {str(e)}"}), 400
    except Exception as e:
        db.session.rollback()
        print(f"Exception in PUT schedule: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"msg": f"Error: {str(e)}"}), 500

@booking_bp.route('/admin/schedules', methods=['GET'])
@jwt_required()
def admin_view_schedules():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    schedules = ServiceSchedule.query.all()
    return jsonify([s.to_dict() for s in schedules]), 200

@booking_bp.route('/admin/schedules/<schedule_id>', methods=['DELETE'])
@jwt_required()
def admin_delete_schedule(schedule_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    try:
        schedule = ServiceSchedule.query.get_or_404(schedule_id)
        
        # Deleting the schedule will now cascade to bookings, payments, and break_times
        # because we added cascade="all, delete-orphan" to those relationships in the models.
        db.session.delete(schedule)
        db.session.commit()
        return jsonify({'msg': 'Jadwal dihapus'}), 200
    except Exception as e:
        db.session.rollback()
        print(f"Error deleting schedule: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'msg': f'Gagal menghapus jadwal: {str(e)}'}), 500

@booking_bp.route('/admin/payments', methods=['GET'])
@jwt_required()
def admin_view_payments():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    status_filter = request.args.get('status', 'pending')
    
    payments = Payment.query.filter_by(status=status_filter).order_by(
        Payment.created_at.desc()
    ).all()
    
    return jsonify([p.to_dict() for p in payments]), 200

@booking_bp.route('/admin/payments/<payment_id>/verify', methods=['POST'])
@jwt_required()
def admin_verify_payment(payment_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    admin_id = get_jwt_identity()
    payment = Payment.query.get_or_404(payment_id)
    
    data = request.get_json()
    
    if data.get('approved'):
        payment.status = 'verified'
        payment.verified_by = admin_id
        payment.verified_at = datetime.now()
        payment.verification_notes = data.get('notes', '')
        
        booking = payment.booking
        
        if payment.payment_type == 'dp':
            booking.status = 'confirmed' # Auto-confirm after DP is verified by admin
        elif payment.payment_type == 'final':
            progress = booking.get_payment_progress()
            if progress['is_fully_paid']:
                booking.status = 'confirmed' # Ensure it stays confirmed or updated correctly
        
        db.session.commit()
        
        return jsonify({
            "msg": "Pembayaran diverifikasi",
            "payment": payment.to_dict(),
            "booking": booking.to_dict()
        }), 200
    else:
        payment.status = 'rejected'
        payment.verified_by = admin_id
        payment.verified_at = datetime.now()
        payment.rejected_reason = data.get('reason', 'Tidak ditentukan')
        
        db.session.commit()
        
        return jsonify({
            "msg": "Pembayaran ditolak",
            "payment": payment.to_dict()
        }), 200

@booking_bp.route('/admin/bookings', methods=['GET'])
@jwt_required()
def admin_view_all_bookings():
    try:
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
        
        status_filter = request.args.get('status')
        
        query = Booking.query
        if status_filter:
            query = query.filter_by(status=status_filter)
        
        bookings = query.order_by(Booking.created_at.desc()).all()
        bookings_data = []
        for b in bookings:
            try:
                bookings_data.append(b.to_dict(include_payments=True))
            except Exception as e:
                print(f"Error serializing booking {b.id}: {str(e)}")
                bookings_data.append({
                    "id": b.id,
                    "user_id": b.user_id,
                    "service_id": b.service_id,
                    "status": b.status,
                    "total_price": b.total_price,
                    "created_at": b.created_at.isoformat() if b.created_at else None,
                    "error": "Failed to serialize full booking data"
                })
        
        return jsonify(bookings_data), 200
    except Exception as e:
        print(f"Error in admin_view_all_bookings: {str(e)}")
        return jsonify({"msg": f"Error: {str(e)}"}), 500

@booking_bp.route('/admin/bookings/<booking_id>', methods=['GET'])
@jwt_required()
def admin_view_booking(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    booking = Booking.query.get_or_404(booking_id)
    return jsonify(booking.to_dict(include_payments=True)), 200

@booking_bp.route('/admin/bookings/<booking_id>/status', methods=['PATCH'])
@jwt_required()
def admin_update_booking_status(booking_id):
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    booking = Booking.query.get_or_404(booking_id)
    data = request.get_json()
    
    new_status = data.get('status')
    if new_status not in ['pending_payment', 'paid', 'confirmed', 'finished', 'cancelled', 'expired']:
        return jsonify({"msg": "Status tidak valid"}), 400
    
    booking.status = new_status
    
    if new_status == 'finished':
        booking.completed_at = datetime.now()
    elif new_status == 'cancelled':
        booking.cancelled_at = datetime.now()
        booking.cancellation_reason = data.get('reason', '')
    
    db.session.commit()
    
    return jsonify({
        "msg": "Status booking diupdate",
        "booking": booking.to_dict()
    }), 200

@booking_bp.route('/admin/bookings-analytics', methods=['GET'])
@jwt_required()
def admin_bookings_analytics():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify({"msg": "Hanya admin yang dapat mengakses"}), 403
    
    all_bookings = Booking.query.all()
    
    total_bookings = len(all_bookings)
    pending_bookings = len([b for b in all_bookings if b.status == 'pending_payment'])
    confirmed_bookings = len([b for b in all_bookings if b.status in ['paid', 'confirmed', 'finished']])
    cancelled_bookings = len([b for b in all_bookings if b.status == 'cancelled'])
    
    avg_confirmation_time = 0
    completed_with_times = [b for b in all_bookings if b.created_at and b.completed_at]
    if completed_with_times:
        total_time = sum((b.completed_at - b.created_at).total_seconds() for b in completed_with_times)
        avg_confirmation_time = int(total_time / len(completed_with_times) / 3600)
    
    return jsonify({
        "total_bookings": total_bookings,
        "pending_bookings": pending_bookings,
        "confirmed_bookings": confirmed_bookings,
        "cancelled_bookings": cancelled_bookings,
        "avg_confirmation_hours": avg_confirmation_time
    }), 200

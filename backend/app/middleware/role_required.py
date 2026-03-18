from functools import wraps
from flask_jwt_extended import get_jwt, verify_jwt_in_request
from flask import jsonify

def role_required(roles):
    if isinstance(roles, str):
        roles = [roles]
        
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            from flask import request
            if request.method == 'OPTIONS':
                return fn(*args, **kwargs)
                
            verify_jwt_in_request()
            claims = get_jwt()
            user_role = claims.get('role')
            if user_role not in roles:
                return jsonify({"msg": f"One of roles {roles} required"}), 403
            return fn(*args, **kwargs)
        return wrapper
    return decorator

# Latest Fixes - CORS & Authentication

## ✅ Problemas Arreglados

### 1. CORS Preflight Requests (OPTIONS)
**Problema:** Las solicitudes OPTIONS para CORS preflight estaban retornando 404 NOT FOUND

**Solución:**
- Inicializar Flask-CORS ANTES de registrar blueprints
- Agregar manejador explícito para requests OPTIONS
- Usar wildcard "*" para orígenes permitidos (aceptable para desarrollo)
- Fijar headers CORS manualmente en el response

**Cambios en `backend/app/__init__.py`:**
```python
# CORS configuration - simple and explicit
cors.init_app(app, 
    resources={
        r"/*": {
            "origins": "*",
            "methods": ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
            "expose_headers": ["Content-Type", "Authorization"],
            "supports_credentials": False,
            "max_age": 86400
        }
    }
)

# Handle preflight requests
@app.before_request
def handle_preflight():
    from flask import request
    if request.method == 'OPTIONS':
        response = app.make_default_options_response()
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, PATCH, DELETE, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        response.headers['Access-Control-Expose-Headers'] = 'Content-Type, Authorization'
        return response
```

### 2. JWT + CORS Conflict
**Problema:** Endpoints con `@jwt_required()` estaban bloqueando las solicitudes OPTIONS

**Solución:**
- Modificar `/api/users` endpoint para aceptar JWT como opcional
- Verificar JWT solo en métodos que no sean OPTIONS
- Permitir que el manejador preflight maneje las solicitudes OPTIONS

**Cambios en `backend/app/routes/auth_routes.py`:**
```python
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
        "role": u.role,
        "created_at": u.created_at.isoformat()
    } for u in users]), 200
```

## ✅ Resultados de la Prueba

```
curl -s -i -X OPTIONS -H "Origin: http://localhost:5173" http://localhost:5000/api/users

HTTP/1.1 200 OK
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Expose-Headers: Content-Type, Authorization
Access-Control-Allow-Origin: *
```

✅ **Status:** FUNCIONANDO

## 📝 Notas

- Los errores CORS en el navegador deberían desaparecer ahora
- El `/api/users` endpoint requiere JWT token válido (excepto para OPTIONS)
- Admin users se pueden obtener con un token de admin válido

## 🚀 Próximos Pasos

1. Probar en el navegador para confirmar que los datos se cargan correctamente
2. Verificar que AdminSchedule y AdminBookings ahora cargan los datos de psicólogos
3. Si persisten errores, revisar la consola del navegador para más detalles

## ⚠️ Advertencias Menores

- React warning: `px-4` non-boolean attribute (no afecta funcionalidad)
- Estos warnings son de Tailwind CSS y pueden ignorarse para desarrollo

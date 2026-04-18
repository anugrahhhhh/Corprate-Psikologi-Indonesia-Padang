from flask import Flask
from app.extensions import db, migrate, jwt, cors, mail
from app.config import Config

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # CORS configuration - robust for development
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

    # Handle preflight requests explicitly
    @app.before_request
    def handle_preflight():
        from flask import request
        if request.method == 'OPTIONS':
            response = app.make_default_options_response()
            response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, PATCH, DELETE, OPTIONS'
            response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
            response.headers['Access-Control-Expose-Headers'] = 'Content-Type, Authorization'
            response.headers['Access-Control-Allow-Origin'] = '*'
            return response

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    mail.init_app(app)
    
    # Import all models
    with app.app_context():
        from app.models import user, booking, article, knowledge_base, landing, faq, clinical_note, emotion_log, chat_message
        db.create_all()
        
        # Initialize Article Retrieval Service (TF-IDF for articles)
        try:
            from app.services.article_retrieval import ArticleRetrievalService
            ArticleRetrievalService.initialize()
        except Exception as e:
            print(f"Warning: Failed to initialize ArticleRetrievalService: {str(e)}")

    # Register Blueprints
    from app.routes.auth_routes import auth_bp
    from app.routes.chat_routes import chat_bp
    from app.routes.kb_routes import kb_bp
    from app.routes.booking_routes import booking_bp
    from app.routes.stats_routes import stats_bp
    from app.routes.article_routes import article_bp
    from app.routes.landing_routes import landing_bp
    from app.routes.faq_routes import faq_bp
    from app.routes.clinical_notes_routes import clinical_notes_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(chat_bp, url_prefix='/api')
    app.register_blueprint(kb_bp, url_prefix='/api')
    app.register_blueprint(booking_bp, url_prefix='/api')
    app.register_blueprint(stats_bp, url_prefix='/api')
    app.register_blueprint(article_bp, url_prefix='/api')
    app.register_blueprint(landing_bp, url_prefix='/api')
    app.register_blueprint(faq_bp, url_prefix='/api')
    app.register_blueprint(clinical_notes_bp, url_prefix='/api')

    # Serve uploads
    from flask import send_from_directory
    @app.route('/uploads/<path:filename>')
    def uploaded_file(filename):
        return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

    # Ensure upload directory exists
    import os
    if not os.path.exists(app.config['UPLOAD_FOLDER']):
        os.makedirs(app.config['UPLOAD_FOLDER'])

    @app.route('/')
    def index():
        return {"status": "Backend is running", "api": "/api"}

    return app

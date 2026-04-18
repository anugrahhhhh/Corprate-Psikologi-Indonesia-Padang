from app import create_app
from app.services.ai_service import AIService
from flask import current_app

app = create_app()
with app.app_context():
    api_key = current_app.config.get('OPENAI_API_KEY')
    provider = current_app.config.get('AI_PROVIDER')
    print(f"Provider: {provider}")
    print(f"API Key exists: {bool(api_key)}")
    if api_key:
        print(f"API Key starts with: {api_key[:10]}...")
    
    print("\nTesting AI Response (Level 1)...")
    resp = AIService.get_response("halo", emotion_level=1)
    print(f"Response: {resp}")

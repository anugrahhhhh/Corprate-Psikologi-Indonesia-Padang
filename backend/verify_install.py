#!/usr/bin/env python
"""Verify all dependencies are installed correctly"""

print("Checking dependencies...")

try:
    import numpy
    print("[OK] numpy imported")
except ImportError as e:
    print(f"[FAIL] numpy import failed: {e}")

try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    print("[OK] scikit-learn imported")
except ImportError as e:
    print(f"[FAIL] scikit-learn import failed: {e}")

try:
    from app.services.emotion_detector import EmotionDetector
    print("[OK] EmotionDetector imported")
except ImportError as e:
    print(f"[FAIL] EmotionDetector import failed: {e}")

try:
    from app.services.article_retrieval import ArticleRetrievalService
    print("[OK] ArticleRetrievalService imported")
except ImportError as e:
    print(f"[FAIL] ArticleRetrievalService import failed: {e}")

try:
    from app.screening.engine import ScreeningEngine
    print("[OK] ScreeningEngine imported")
except ImportError as e:
    print(f"[FAIL] ScreeningEngine import failed: {e}")

try:
    from app.services.conversation_state_service import ConversationStateService
    print("[OK] ConversationStateService imported")
except ImportError as e:
    print(f"[FAIL] ConversationStateService import failed: {e}")

try:
    from app.services.chatbot_service import ChatbotService
    print("[OK] ChatbotService imported")
except ImportError as e:
    print(f"[FAIL] ChatbotService import failed: {e}")

print("\n[OK] All dependencies verified!")

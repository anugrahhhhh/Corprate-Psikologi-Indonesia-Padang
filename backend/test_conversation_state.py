#!/usr/bin/env python
"""
Test script to verify conversation state implementation
"""
import sys

try:
    print("Testing imports...")
    from app import create_app
    print("  [OK] create_app")
    
    from app.services.chatbot_service import ChatbotService
    print("  [OK] ChatbotService")
    
    from app.services.conversation_state_service import ConversationStateService
    print("  [OK] ConversationStateService")
    
    from app.utils.state_utils import suggest_screening_response, reset_to_normal_chat
    print("  [OK] state_utils functions")
    
    from app.models.user import User
    print("  [OK] User model")
    
    print("\nAll imports successful!")
    print("\nKey classes and functions available:")
    print("  - ChatbotService.process_message(message, user_id=None)")
    print("  - ConversationStateService.get_user_state(user_id)")
    print("  - ConversationStateService.set_user_state(user_id, state)")
    print("  - suggest_screening_response(user_id)")
    print("  - reset_to_normal_chat(user_id)")
    
    print("\nConversation States:")
    print("  - normal_chat (default)")
    print("  - offering_screening")
    print("  - screening_in_progress")
    
    print("\nSetup complete! Ready for testing.")
    
except Exception as e:
    print(f"ERROR: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)

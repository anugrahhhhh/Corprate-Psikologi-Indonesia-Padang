# Conversation State System Guide

## Overview
The conversation state system manages the flow of user interactions in the chatbot. It allows the system to track what state a conversation is in and respond appropriately before processing regular chat logic.

## Architecture

```
User sends message
    ↓
[LAYER 0] Conversation State Checking ← NEW LAYER (this guide)
    ↓ (if no state action)
[LAYER 1] Safety Check (Crisis detection)
    ↓ (if no crisis)
[LAYER 2] FAQ Check
    ↓ (if no match)
[LAYER 3] Knowledge Base Retrieval
    ↓ (if no match)
[LAYER 4] Articles Retrieval
    ↓ (if no match)
[LAYER 5] AI Fallback
    ↓
Send Response
```

## Conversation States

### 1. `normal_chat` (Default)
- User can ask any question
- Normal chat flow is followed
- All layers (1-5) are processed

**When to use:**
- Default state for all users
- User just finished screening
- User declined screening offer

### 2. `offering_screening`
- Chatbot has suggested a screening
- Waiting for yes/no response
- Bypasses layers 1-5 until user responds

**When to use:**
- After detecting emotional distress
- When user might benefit from assessment
- Based on chat context analysis

**Expected user responses:**
- YES: "ya", "yes", "iya", "yup", "baik", "boleh", "setuju", "ok", "okay", "oke"
  - Sets state to `screening_in_progress`
  - Redirects to screening module
- NO: "tidak", "no", "nope", "tidak mau", "tidak perlu", "skip", "nggak"
  - Sets state back to `normal_chat`
  - Resumes normal chat

### 3. `screening_in_progress`
- User is in the middle of a screening
- Redirects to screening module
- Does not process regular chat

**When to use:**
- User just accepted screening offer
- User clicked "Continue Screening"

**How it ends:**
- After screening completes → state resets to `normal_chat`
- Call `reset_to_normal_chat(user_id)` when screening finishes

## Files & Structure

### New Service: `conversation_state_service.py`
```python
ConversationStateService.get_user_state(user_id)
ConversationStateService.set_user_state(user_id, state)
ConversationStateService.handle_offering_screening_state(user_id, message)
ConversationStateService.handle_screening_in_progress_state(user_id)
```

### Updated Services
- **chat_routes.py**: Now passes `user_id` to chatbot service
- **chatbot_service.py**: Added state checking layer before intent detection

### Utility Functions: `state_utils.py`
```python
offer_screening_to_user(user_id, message)
suggest_screening_response(user_id)
reset_to_normal_chat(user_id)
```

## Usage Examples

### Example 1: Suggest Screening
```python
from app.utils.state_utils import suggest_screening_response

# In any route/service where you want to offer screening:
user_id = "user_123"
response = suggest_screening_response(user_id)
# response['message'] = "Berdasarkan yang Anda ceritakan, screening bisa membantu..."
# User's state is now 'offering_screening'
```

### Example 2: Custom Screening Message
```python
from app.utils.state_utils import offer_screening_to_user

user_id = "user_123"
custom_message = "Berdasarkan percakapan kita, saya sarankan Anda ikut screening untuk..."
response = offer_screening_to_user(user_id, custom_message)
```

### Example 3: Reset State After Screening
```python
from app.utils.state_utils import reset_to_normal_chat

# After screening is completed:
user_id = "user_123"
reset_to_normal_chat(user_id)
# State is now 'normal_chat', user can chat normally again
```

### Example 4: Check User's Current State
```python
from app.services.conversation_state_service import ConversationStateService

user_id = "user_123"
state = ConversationStateService.get_user_state(user_id)
# Returns: 'normal_chat', 'offering_screening', or 'screening_in_progress'
```

## Flow Diagrams

### Scenario 1: Normal Chat
```
User sends message
    ↓
State is 'normal_chat' → No action, continue
    ↓
Process through layers 1-5
    ↓
Send AI response
```

### Scenario 2: Screening Offer
```
User sends message
    ↓
Chatbot suggests screening → set state to 'offering_screening'
    ↓
User replies "ya" → state becomes 'screening_in_progress'
    ↓
Redirect to screening module
    ↓
User completes screening → reset state to 'normal_chat'
```

### Scenario 3: User Declines Screening
```
User sends message
    ↓
State is 'offering_screening'
    ↓
User replies "tidak" → state becomes 'normal_chat'
    ↓
Resume normal chat
```

## Response Format

### State Response Example
```json
{
  "source": "state",
  "state": "offering_screening",
  "message": "Berdasarkan yang Anda ceritakan...",
  "action": "redirect_to_screening"
}
```

### Normal Chat Response Example
```json
{
  "source": "ai",
  "confidence_score": 0.8,
  "message": "Jawaban dari AI...",
  "state": "normal_chat"
}
```

## Important Notes

1. **State is checked FIRST**: Before any intent detection, state is checked
2. **No duplicate processing**: If state handles the message, layers 1-5 are skipped
3. **Existing logic preserved**: All old chat logic remains unchanged
4. **JWT & RBAC intact**: Authentication and authorization unaffected
5. **Database persistent**: States are stored in users table with `conversation_state` column

## Keyword Matching for Screening Offer

### Yes Keywords
- ya, yes, iya, yup, baik, boleh, setuju, ok, okay, oke

### No Keywords
- tidak, no, nope, tidak mau, tidak perlu, skip, nggak

**Matching logic:**
- Case-insensitive
- Substring matching (e.g., "ya oke" matches "ya")
- First match wins (yes keywords checked first)

## Integration Checklist

- [x] User model has `conversation_state` column
- [x] Migration created (migration 003)
- [x] `ConversationStateService` created
- [x] `ChatbotService` updated with state layer
- [x] `chat_routes.py` passes user_id
- [x] Utility functions in `state_utils.py`
- [ ] Frontend updated to handle action responses
- [ ] Screening module calls `reset_to_normal_chat` on completion
- [ ] AI service optionally uses `suggest_screening_response` when needed

## Testing

### Test State Retrieval
```bash
curl -X GET http://localhost:5000/api/user/conversation-state \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

### Test Chat with State
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"message": "Saya merasa sedih"}'
```

## Future Enhancements

1. **More States**: Add states like `crisis_support`, `appointment_scheduling`, etc.
2. **State Timeout**: Auto-reset states after N minutes of inactivity
3. **State History**: Log state transitions for analytics
4. **Conditional Logic**: Different responses based on user role/data
5. **State Validation**: Prevent invalid state transitions

## Troubleshooting

### State Not Updating
- Check database connection
- Verify user exists in database
- Check for exceptions in logs

### State Checking Not Triggered
- Verify user_id is being passed correctly
- Check JWT token is valid
- Ensure conversation_state column exists in users table

### Screening Offer Not Triggering
- Verify offer_screening_to_user() is called
- Check state is set to 'offering_screening'
- User must respond with correct keywords

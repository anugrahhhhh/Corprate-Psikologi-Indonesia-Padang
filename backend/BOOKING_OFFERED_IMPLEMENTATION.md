# Booking Offered State Implementation (Tahap 4)

## Overview

**Tahap 4** menambahkan state baru `booking_offered` ke dalam conversation state machine. State ini digunakan untuk menangani penawaran booking konsultasi kepada user yang memiliki hasil screening dengan risk level **high**.

## System Architecture

### Updated Conversation State Flow

```
User sends message
    ↓
ChatbotService.process_message()
    ↓
LAYER 0: Conversation State Checking
    ├─ IF state == 'normal_chat': continue
    ├─ IF state == 'offering_screening': 
    │  ├─ handle_offering_screening_state()
    │  └─ Return (don't continue to other layers)
    │
    ├─ IF state == 'screening_in_progress':
    │  ├─ handle_screening_in_progress_state()
    │  ├─ On completion:
    │  │  ├─ If risk_level == 'high':
    │  │  │  └─ Set state to 'booking_offered' ← NEW
    │  │  │  └─ Return booking offer
    │  │  └─ If risk_level == 'low' or 'medium':
    │  │     └─ Reset to 'normal_chat'
    │  └─ Return (don't continue to other layers)
    │
    └─ IF state == 'booking_offered': ← NEW STATE HANDLER
       ├─ handle_booking_offered_state()
       ├─ Parse user response (yes/no)
       ├─ If YES: Reset to 'normal_chat', return booking redirect
       ├─ If NO: Reset to 'normal_chat', return resume message
       └─ Return (don't continue to other layers)
    ↓
LAYER 0.5: Emotional Distress Detection
    ↓ ... rest of layers
```

## Components

### 1. Updated ConversationStateService

**File**: `app/services/conversation_state_service.py`

#### Method: `handle_screening_in_progress_state()` (Modified)

**Key Changes**:
```python
if risk_level == 'high':
    # Set state to booking_offered for high risk users
    ConversationStateService.set_user_state(user_id, 'booking_offered')
    response['state'] = 'booking_offered'
    response['offer_booking'] = True
else:
    # Reset to normal_chat for low/medium risk
    ConversationStateService.set_user_state(user_id, 'normal_chat')
```

When screening completes with **high risk** (score >= 10):
- State changes from `screening_in_progress` to `booking_offered`
- Response includes `offer_booking: True`
- Booking recommendation message is included in response

#### Method: `handle_booking_offered_state()` (NEW)

**Signature**:
```python
@staticmethod
def handle_booking_offered_state(user_id, message):
    """
    Handle booking offered state.
    
    After screening shows high risk, user is asked if they want to book a consultation.
    """
```

**Functionality**:

1. **Parse User Response**:
   - Yes keywords: `ya, yes, iya, yup, baik, boleh, setuju, ok, okay, oke, tertarik, ingin`
   - No keywords: `tidak, no, nope, tidak mau, tidak perlu, skip, nggak, tidak tertarik`

2. **If User Agrees (Yes)**:
   ```python
   {
       'source': 'state',
       'state': 'booking_offered',
       'action': 'redirect_to_booking',
       'message': 'Bagus! Saya akan membimbing Anda untuk membuat jadwal konsultasi...',
       'booking_link': '/booking',
       'recommendation': 'Kami merekomendasikan memilih layanan yang relevan...'
   }
   ```
   - State resets to `normal_chat`
   - Frontend receives redirect signal
   - User navigated to booking page

3. **If User Declines (No)**:
   ```python
   {
       'source': 'state',
       'state': 'normal_chat',
       'action': 'resume_normal_chat',
       'message': 'Saya mengerti. Anda dapat membuat jadwal konsultasi kapan saja...'
   }
   ```
   - State resets to `normal_chat`
   - Chat continues normally

4. **If Response is Unclear**:
   ```python
   {
       'source': 'state',
       'state': 'booking_offered',
       'action': 'clarify',
       'message': 'Mohon maaf, saya tidak memahami jawaban Anda. Apakah Anda tertarik untuk membuat jadwal konsultasi?'
   }
   ```
   - State remains `booking_offered`
   - User is asked again

### 2. Updated ChatbotService

**File**: `app/services/chatbot_service.py`

**Method**: `_check_conversation_state()` (Modified)

```python
@staticmethod
def _check_conversation_state(user_id, message):
    state = ConversationStateService.get_user_state(user_id)
    
    if state == 'offering_screening':
        return ConversationStateService.handle_offering_screening_state(user_id, message)
    elif state == 'screening_in_progress':
        return ConversationStateService.handle_screening_in_progress_state(user_id, message)
    elif state == 'booking_offered':  # ← NEW
        return ConversationStateService.handle_booking_offered_state(user_id, message)
    
    return None
```

The `booking_offered` state is checked in LAYER 0, so it has the highest priority and bypasses all other processing layers.

## Risk Level Categorization

**From `ScreeningEngine._get_risk_level()`**:

| Score Range | Risk Level | Trigger Booking Offer? |
|------------|-----------|----------------------|
| 0-4       | low       | ✗ No                 |
| 5-9       | medium    | ✗ No                 |
| 10+       | high      | ✓ Yes                |

**Example Score Ranges by Instrument**:
- **PHQ-9**: 0-27 total points (0-4 = low, 5-14 = medium, 15-27 = high)
- **GAD-7**: 0-21 total points (0-4 = low, 5-9 = medium, 10-21 = high)
- **ISI**: 0-28 total points (0-7 = low, 8-14 = medium, 15-28 = high)

## Complete User Journey

### Scenario: User Takes Screening with High Risk Result

```
1. User triggers emotional detection or accepts screening offer
   State: normal_chat → offering_screening
   
2. User answers "ya" to screening offer
   State: offering_screening → screening_in_progress
   Message: First screening question displayed
   
3. User answers all screening questions (e.g., PHQ-9: 9 questions)
   State: screening_in_progress → ?
   
4. Screening completes with score 15 (HIGH RISK)
   State: screening_in_progress → booking_offered
   Message: Booking offer displayed
   
5a. User responds "ya" (accepts booking)
   State: booking_offered → normal_chat
   Action: redirect_to_booking
   Frontend: Navigate to booking page
   
5b. User responds "tidak" (declines booking)
   State: booking_offered → normal_chat
   Message: Resume message displayed
```

## Response Structure

### Booking Accepted Response
```json
{
  "source": "state",
  "state": "booking_offered",
  "action": "redirect_to_booking",
  "message": "Bagus! Saya akan membimbing Anda untuk membuat jadwal konsultasi...",
  "booking_link": "/booking",
  "recommendation": "Kami merekomendasikan memilih layanan yang relevan dengan kondisi Anda..."
}
```

### Booking Declined Response
```json
{
  "source": "state",
  "state": "normal_chat",
  "action": "resume_normal_chat",
  "message": "Saya mengerti. Anda dapat membuat jadwal konsultasi kapan saja Anda merasa siap..."
}
```

### Unclear Response
```json
{
  "source": "state",
  "state": "booking_offered",
  "action": "clarify",
  "message": "Mohon maaf, saya tidak memahami jawaban Anda. Apakah Anda tertarik untuk membuat jadwal konsultasi dengan psikolog kami?"
}
```

## Database Impact

**No breaking changes**:
- Uses existing `conversation_state` column in User model
- Values: `'normal_chat'`, `'offering_screening'`, `'screening_in_progress'`, `'booking_offered'`
- Screening results already saved to `ScreeningResult` table during completion
- No new tables or columns required

## Frontend Integration

### Required Actions

1. **Display Booking Offer**:
   When `action == 'redirect_to_booking'`:
   - Show the message with recommendation
   - Display button/link to booking page

2. **Handle Navigation**:
   - Check `booking_link` field
   - Navigate to booking flow (typically `/booking` or similar)
   - May pre-fill service recommendations based on screening results

3. **Resume Normal Chat**:
   When `action == 'resume_normal_chat'`:
   - Continue chat as normal
   - No special UI changes

### Example Frontend Logic
```javascript
// In chat component handler
if (response.action === 'redirect_to_booking') {
  // Show booking offer message
  displayMessage(response.message);
  displayRecommendation(response.recommendation);
  
  // Provide navigation button
  showBookingButton(response.booking_link);
  
  // Or auto-navigate after delay
  setTimeout(() => navigate('/booking'), 2000);
}
```

## Testing Scenarios

### Test Case 1: High Risk Booking Acceptance
```
1. User says something with high emotional keywords
2. System offers screening
3. User accepts screening
4. System asks questions (PHQ-9)
5. User answers to reach score >= 10
6. System offers booking
7. User says "ya"
8. Expected: Booking page redirect, state = normal_chat
```

### Test Case 2: High Risk Booking Rejection
```
1-6. Same as Test Case 1
7. User says "tidak"
8. Expected: Resume message, state = normal_chat
```

### Test Case 3: Low Risk No Booking Offer
```
1-4. Same setup
5. User answers to reach score 0-4 (low)
6. Expected: No booking offer, state = normal_chat, completion message
```

### Test Case 4: Unclear Booking Response
```
1-6. Booking offer shown
7. User says "maybe" or unclear text
8. Expected: Ask again, state = booking_offered
```

## Error Handling

### Potential Issues & Solutions

| Issue | Root Cause | Solution |
|-------|-----------|----------|
| User stuck in booking_offered | Network error during state reset | Clarify action resets state to normal_chat |
| Booking link 404 | Frontend routing issue | Verify booking route exists in frontend |
| Multiple offers | User sends multiple messages | All handled, state resets properly |
| Database state mismatch | Concurrent requests | SQLAlchemy handles with session commits |

## Logging

All state transitions are logged:

```python
logger.info(f"User {user_id} screening is high risk, offering booking")
logger.info(f"User {user_id} accepted booking offer")
logger.info(f"User {user_id} declined booking offer")
logger.warning(f"Unclear booking response from user {user_id}: '{message}'")
```

Check logs to monitor:
- High-risk user conversion rates
- Booking acceptance/decline ratios
- System behavior issues

## Summary of Changes

### Files Modified
1. **`app/services/conversation_state_service.py`**
   - Modified: `handle_screening_in_progress_state()`
   - Added: `handle_booking_offered_state()`

2. **`app/services/chatbot_service.py`**
   - Modified: `_check_conversation_state()` to handle `booking_offered` state

### No Files Added
- No new models or migrations
- No new routes
- No breaking changes to existing API

### Backward Compatibility
✓ Fully backward compatible
✓ Existing chat/screening/booking systems unaffected
✓ Only adds new state handling path

## Key Features

✅ **Automatic High-Risk Detection**: Screening completion automatically triggers booking offer for high-risk users  
✅ **Natural Language Understanding**: Flexible yes/no response parsing in Indonesian and English  
✅ **Smart State Management**: Automatic state reset regardless of user choice  
✅ **Error Recovery**: Unclear responses handled gracefully with clarification  
✅ **Logging & Monitoring**: All transitions logged for analytics  
✅ **No Breaking Changes**: Fully compatible with existing systems  
✅ **Database Efficient**: No new tables or complex queries needed

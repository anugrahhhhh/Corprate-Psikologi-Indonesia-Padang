# Testing & Integration Guide

## System Testing Overview

This guide covers testing the complete 4-stage chat system integration.

## Unit Tests

### 1. Emotion Detector Tests

Test file: `tests/test_emotion_detector.py` (already exists from TAHAP 2)

**Test Cases**:
```python
def test_no_emotional_keywords():
    score = EmotionDetector.calculate_emotional_score("Apa itu psikologi?")
    assert score == 0

def test_single_low_distress():
    score = EmotionDetector.calculate_emotional_score("Aku sedang sedih")
    assert score >= 1

def test_single_medium_distress():
    score = EmotionDetector.calculate_emotional_score("Aku putus asa")
    assert score >= 2

def test_single_high_distress():
    score = EmotionDetector.calculate_emotional_score("Aku ingin mati")
    assert score >= 5

def test_negation_handling():
    score = EmotionDetector.calculate_emotional_score("Aku tidak sedih")
    assert score == 0  # Negation prevents scoring

def test_crisis_keywords():
    score = EmotionDetector.calculate_emotional_score("Aku ingin bunuh diri sekarang")
    assert EmotionDetector.is_high_risk(score)  # Should be True

def test_multiple_keywords():
    score = EmotionDetector.calculate_emotional_score("Aku sedih, lelah, dan putus asa")
    assert score >= 4  # At least 1+1+2
```

**Run Tests**:
```bash
cd backend
pytest tests/test_emotion_detector.py -v
```

### 2. Screening Engine Tests

Test file: Create `tests/test_screening_engine.py`

**Test Cases**:
```python
def test_start_screening():
    user_id = "test_user_1"
    result = ScreeningEngine.start_screening(user_id, 'phq9')
    
    assert result['success'] == True
    assert result['message'] != None
    assert user_id in ScreeningEngine._screening_sessions

def test_process_answer_valid():
    user_id = "test_user_2"
    ScreeningEngine.start_screening(user_id, 'phq9')
    
    result = ScreeningEngine.process_answer(user_id, 2)  # Valid score
    
    assert result['success'] == True
    assert result['screening_complete'] in [True, False]

def test_process_answer_invalid():
    user_id = "test_user_3"
    ScreeningEngine.start_screening(user_id, 'phq9')
    
    result = ScreeningEngine.process_answer(user_id, 99)  # Invalid
    
    assert result['success'] == False

def test_screening_completion_high_risk():
    user_id = "test_user_4"
    ScreeningEngine.start_screening(user_id, 'phq9')
    
    # Answer all 9 questions with high scores
    for i in range(9):
        result = ScreeningEngine.process_answer(user_id, 3)  # Max score
    
    assert result['screening_complete'] == True
    assert result['result']['risk_level'] == 'high'
    assert result['result']['total_score'] == 27  # 9 * 3

def test_screening_completion_low_risk():
    user_id = "test_user_5"
    ScreeningEngine.start_screening(user_id, 'phq9')
    
    # Answer all questions with low scores
    for i in range(9):
        result = ScreeningEngine.process_answer(user_id, 0)
    
    assert result['result']['risk_level'] == 'low'

def test_cancel_screening():
    user_id = "test_user_6"
    ScreeningEngine.start_screening(user_id, 'phq9')
    
    cancelled = ScreeningEngine.cancel_screening(user_id)
    
    assert cancelled == True
    assert ScreeningEngine.has_active_screening(user_id) == False

def test_progress_tracking():
    user_id = "test_user_7"
    ScreeningEngine.start_screening(user_id, 'phq9')
    
    progress = ScreeningEngine.get_screening_progress(user_id)
    
    assert progress['current_question'] == 1
    assert progress['total_questions'] == 9
    assert progress['progress_percentage'] == 11  # 1/9 ≈ 11%
```

**Run Tests**:
```bash
pytest tests/test_screening_engine.py -v
```

### 3. Conversation State Service Tests

Test file: Create `tests/test_conversation_state_service.py`

**Test Cases**:
```python
def test_get_user_state_default():
    # New user defaults to normal_chat
    user_id = "new_user"
    state = ConversationStateService.get_user_state(user_id)
    assert state == 'normal_chat'

def test_set_and_get_state():
    user_id = "test_user"
    ConversationStateService.set_user_state(user_id, 'offering_screening')
    
    state = ConversationStateService.get_user_state(user_id)
    assert state == 'offering_screening'

def test_handle_offering_screening_yes():
    user_id = "test_user_accept"
    response = ConversationStateService.handle_offering_screening_state(
        user_id, "ya, saya bersedia"
    )
    
    assert response['action'] == 'awaiting_answer'  # Screening started
    assert ConversationStateService.get_user_state(user_id) == 'screening_in_progress'

def test_handle_offering_screening_no():
    user_id = "test_user_decline"
    response = ConversationStateService.handle_offering_screening_state(
        user_id, "tidak, terima kasih"
    )
    
    assert response['action'] == 'resume_normal_chat'
    assert ConversationStateService.get_user_state(user_id) == 'normal_chat'

def test_handle_booking_offered_yes():
    user_id = "test_user_booking_yes"
    ConversationStateService.set_user_state(user_id, 'booking_offered')
    
    response = ConversationStateService.handle_booking_offered_state(
        user_id, "ya, saya tertarik"
    )
    
    assert response['action'] == 'redirect_to_booking'
    assert response['booking_link'] == '/booking'
    assert ConversationStateService.get_user_state(user_id) == 'normal_chat'

def test_handle_booking_offered_no():
    user_id = "test_user_booking_no"
    ConversationStateService.set_user_state(user_id, 'booking_offered')
    
    response = ConversationStateService.handle_booking_offered_state(
        user_id, "tidak, terima kasih"
    )
    
    assert response['action'] == 'resume_normal_chat'
    assert ConversationStateService.get_user_state(user_id) == 'normal_chat'

def test_handle_booking_offered_unclear():
    user_id = "test_user_booking_unclear"
    ConversationStateService.set_user_state(user_id, 'booking_offered')
    
    response = ConversationStateService.handle_booking_offered_state(
        user_id, "maybe, I need to think"
    )
    
    assert response['action'] == 'clarify'
    assert ConversationStateService.get_user_state(user_id) == 'booking_offered'
```

**Run Tests**:
```bash
pytest tests/test_conversation_state_service.py -v
```

## Integration Tests

### Complete User Journey Test

Test file: Create `tests/test_complete_journey.py`

```python
import time
from app.services.chatbot_service import ChatbotService
from app.services.conversation_state_service import ConversationStateService
from app.screening.engine import ScreeningEngine

def test_complete_journey_emotional_to_booking():
    """Test complete flow from emotional detection to booking offer"""
    user_id = "journey_test_user"
    
    # Step 1: User triggers emotional detection
    print("\n=== STEP 1: Emotional Detection ===")
    response = ChatbotService.process_message(
        "Aku sangat sedih dan putus asa, ingin mengakhiri semuanya",
        user_id
    )
    
    assert response['source'] == 'emotional_detection'
    assert response['action'] == 'offer_screening'
    assert response['state'] == 'offering_screening'
    assert ConversationStateService.get_user_state(user_id) == 'offering_screening'
    print(f"✓ Emotional score: {response['emotional_score']}")
    
    # Step 2: User accepts screening
    print("\n=== STEP 2: Accept Screening ===")
    response = ChatbotService.process_message("ya, saya bersedia", user_id)
    
    assert response['action'] == 'awaiting_answer'
    assert ConversationStateService.get_user_state(user_id) == 'screening_in_progress'
    assert 'options' in response  # Should have question options
    print(f"✓ Screening started: {response['message'][:50]}...")
    
    # Step 3: Answer screening questions (PHQ-9: 9 questions)
    print("\n=== STEP 3: Complete Screening ===")
    for i in range(8):  # 8 more questions (already got first)
        response = ChatbotService.process_message("3", user_id)  # Max score (high risk)
        if i < 7:
            assert response['action'] == 'awaiting_answer'
            print(f"  Q{i+2}: ✓")
    
    # Last answer triggers completion
    response = ChatbotService.process_message("3", user_id)
    
    assert response['screening_complete'] == True
    assert response['result']['risk_level'] == 'high'
    assert response['state'] == 'booking_offered'
    assert ConversationStateService.get_user_state(user_id) == 'booking_offered'
    print(f"✓ Screening complete: Score={response['result']['total_score']}, Risk=high")
    
    # Step 4: User accepts booking
    print("\n=== STEP 4: Accept Booking ===")
    response = ChatbotService.process_message("ya, saya tertarik", user_id)
    
    assert response['action'] == 'redirect_to_booking'
    assert response['booking_link'] == '/booking'
    assert ConversationStateService.get_user_state(user_id) == 'normal_chat'
    print(f"✓ Booking offer accepted: {response['message'][:50]}...")
    
    # Step 5: User can continue normal chat
    print("\n=== STEP 5: Normal Chat Resume ===")
    response = ChatbotService.process_message("Terima kasih, sangat membantu", user_id)
    
    assert ConversationStateService.get_user_state(user_id) == 'normal_chat'
    print(f"✓ Chat resumed normally")
    
    print("\n=== JOURNEY COMPLETE ===")
    print("✓ Full flow: Emotion → Screening → Booking → Normal Chat")

def test_booking_rejection_path():
    """Test flow where user rejects booking offer"""
    user_id = "booking_rejection_test"
    
    # Setup: Get to booking_offered state
    ConversationStateService.set_user_state(user_id, 'booking_offered')
    
    # User declines
    response = ChatbotService.process_message("tidak, terima kasih", user_id)
    
    assert response['action'] == 'resume_normal_chat'
    assert ConversationStateService.get_user_state(user_id) == 'normal_chat'
    print("✓ Booking rejection handled correctly")

def test_low_risk_no_booking():
    """Test that low-risk screening doesn't trigger booking offer"""
    user_id = "low_risk_test"
    
    # Setup: Get to screening_in_progress
    ConversationStateService.set_user_state(user_id, 'offering_screening')
    response = ChatbotService.process_message("ya", user_id)
    assert response['action'] == 'awaiting_answer'
    
    # Answer all with low scores
    for i in range(8):
        ChatbotService.process_message("0", user_id)  # Min score
    
    response = ChatbotService.process_message("0", user_id)  # Last answer
    
    assert response['result']['risk_level'] == 'low'
    assert response['state'] == 'normal_chat'  # NOT booking_offered
    assert 'offer_booking' not in response or response['offer_booking'] == False
    print("✓ Low-risk screening correctly skips booking offer")
```

**Run Integration Tests**:
```bash
pytest tests/test_complete_journey.py -v -s
```

## Manual Testing Checklist

### Test Case 1: Complete Happy Path

```
Step 1: User triggers emotional detection
Input:  "Aku sedang sangat putus asa dan ingin bunuh diri"
Expected: Emotional score >= 5, screening offer
Status: [ ]

Step 2: User accepts screening
Input:  "ya"
Expected: First screening question displayed
Status: [ ]

Step 3: User answers all questions (PHQ-9)
Input:  "3, 3, 3, 3, 3, 3, 3, 3, 3" (one per question)
Expected: High risk result, booking offer
Status: [ ]

Step 4: User accepts booking
Input:  "ya, saya tertarik"
Expected: Booking redirect message
Status: [ ]

Step 5: Verify state reset
Check DB: User state = "normal_chat"
Status: [ ]
```

### Test Case 2: Emotion Detection Only

```
Step 1: User asks normal question
Input:  "Bagaimana cara mengatasi stress?"
Expected: Normal chat response (article or AI)
Status: [ ]

Step 2: Verify no state change
Check DB: User state = "normal_chat"
Status: [ ]
```

### Test Case 3: Booking Rejection

```
Step 1-3: Same as Test Case 1
Status: [ ]

Step 4: User rejects booking
Input:  "tidak, terima kasih"
Expected: Resume message, state = normal_chat
Status: [ ]

Step 5: Continue chat normally
Input:  "Thanks, I feel better"
Expected: Normal response (no state change)
Status: [ ]
```

### Test Case 4: Unclear Booking Response

```
Step 1-3: Same as Test Case 1
Status: [ ]

Step 4: User gives unclear response
Input:  "maybe later"
Expected: Clarification message, state = booking_offered
Status: [ ]

Step 5: User clarifies
Input:  "ya"
Expected: Booking redirect
Status: [ ]
```

### Test Case 5: Low Risk Screening

```
Step 1: Trigger screening
Input:  "Aku sedang sedih" (triggers emotion detection)
Status: [ ]

Step 2-3: Accept and complete screening with low scores
Input:  "ya" then "0, 0, 0, 0, 0, 0, 0, 0, 0"
Expected: Low risk result, NO booking offer
Status: [ ]

Step 4: State = normal_chat
Check DB: User state = "normal_chat"
Status: [ ]
```

## API Testing with cURL

### Test Emotional Detection

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "Aku ingin bunuh diri"}'

# Expected response
{
  "source": "emotional_detection",
  "state": "offering_screening",
  "action": "offer_screening",
  "emotional_score": 12,
  "message": "Saya melihat Anda sedang mengalami tekanan berat..."
}
```

### Test Screening Response

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "ya"}'

# Expected response (with options array)
{
  "source": "state",
  "action": "awaiting_answer",
  "state": "screening_in_progress",
  "message": "Dalam dua minggu terakhir, seberapa sering Anda...",
  "options": [...]
}
```

### Test Answer Processing

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "2"}'

# Expected: Next question or result (depends on position)
```

### Test Booking Offer Response

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "ya, saya tertarik"}'

# Expected response
{
  "source": "state",
  "action": "redirect_to_booking",
  "state": "booking_offered",
  "message": "Bagus! Saya akan membimbing Anda...",
  "booking_link": "/booking"
}
```

## Performance Testing

### Load Test Configuration

```bash
# Install siege
pip install siege

# Create test file with URLs
cat > urls.txt << EOF
http://localhost:5000/api/chat POST {"message": "Aku sedih"}
http://localhost:5000/api/chat POST {"message": "3"}
http://localhost:5000/api/chat POST {"message": "ya"}
EOF

# Run load test
siege -f urls.txt -c 10 -r 100 -m

# Expected: < 100ms average response time
```

## Database Verification

### Check Conversation State

```sql
-- Verify user states are being saved
SELECT id, username, conversation_state, created_at 
FROM "user" 
WHERE conversation_state != 'normal_chat'
ORDER BY created_at DESC
LIMIT 10;
```

### Check Screening Results

```sql
-- Verify screening results are saved
SELECT id, user_id, screening_id, total_score, category_result, created_at
FROM screening_result
ORDER BY created_at DESC
LIMIT 10;
```

### Check High Risk Users

```sql
-- Find high-risk screening results
SELECT sr.id, sr.user_id, sr.total_score, sr.category_result, u.username
FROM screening_result sr
JOIN "user" u ON sr.user_id = u.id
WHERE CAST(sr.total_score AS INTEGER) >= 10
ORDER BY sr.created_at DESC;
```

## Monitoring Queries

### Emotional Detection Usage

```sql
-- Count emotional detection triggers
SELECT COUNT(*) as emotion_triggers, 
       DATE(created_at) as date
FROM screening_result
WHERE screening_id = 'emotional'
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

### Screening Completion Rate

```sql
-- Completion rate
SELECT 
  COUNT(DISTINCT user_id) as started,
  COUNT(*) as completed,
  ROUND(100.0 * COUNT(*) / COUNT(DISTINCT user_id), 2) as completion_rate
FROM screening_result;
```

### Booking Conversion

```sql
-- Booking offers to actual bookings
SELECT 
  COUNT(DISTINCT sr.user_id) as offer_count,
  COUNT(DISTINCT b.user_id) as booking_count,
  ROUND(100.0 * COUNT(DISTINCT b.user_id) / COUNT(DISTINCT sr.user_id), 2) as conversion_rate
FROM screening_result sr
LEFT JOIN booking b ON sr.user_id = b.user_id
WHERE sr.total_score >= 10;
```

## Debugging Tips

### Enable Detailed Logging

```python
# In your app config
LOGGING_LEVEL = 'DEBUG'

# Then check logs for:
# - "Emotional score: X, Risk level: Y"
# - "Screening started for user X"
# - "Screening completed for user X"
# - "User X accepted booking offer"
```

### Check State Transitions

```python
# In conversation_state_service.py, add:
print(f"[STATE CHANGE] User {user_id}: {old_state} → {new_state}")

# Check terminal output or log file
```

### Test Individual Components

```python
# Direct component testing
from app.services.emotion_detector import EmotionDetector
from app.screening.engine import ScreeningEngine

# Test emotion
score = EmotionDetector.calculate_emotional_score("Aku ingin mati")
print(f"Score: {score}")  # Should be >= 5

# Test screening
result = ScreeningEngine.start_screening("test_user", "phq9")
print(result)  # Should have first question
```

## Summary

✅ **Backend Testing**: All unit tests should pass  
✅ **Integration Testing**: Complete journey tests should pass  
✅ **Manual Testing**: All 5 test cases should succeed  
✅ **API Testing**: cURL requests should return expected responses  
✅ **Database**: Verify states and results are saved correctly  
✅ **Performance**: Response times < 100ms  

Once all tests pass, the system is ready for frontend integration!

# Chat System Quick Reference Guide

## At a Glance

**4-Stage Intelligent Chat System** for detecting emotional distress, conducting assessments, and recommending professional help.

| Stage | Component | Purpose | Trigger |
|-------|-----------|---------|---------|
| 1 | Article Retrieval | Find relevant articles via TF-IDF | User message |
| 2 | Emotional Detection | Detect distress & auto-offer screening | User keywords |
| 3 | Screening Engine | Conduct multi-step assessments | User accepts offer |
| 4 | Booking Offered | Recommend professional consultation | High-risk result |

## State Machine

```
normal_chat (default)
    ↓
[High emotion keywords detected]
    ↓
offering_screening
    ├─ User: "ya" → start screening
    └─ User: "tidak" → back to normal_chat
    ↓
screening_in_progress
    ├─ Answer questions (0-3 scores)
    └─ On complete:
       ├─ Score 0-4 → normal_chat
       ├─ Score 5-9 → normal_chat
       └─ Score 10+ → booking_offered
    ↓
booking_offered
    ├─ User: "ya" → redirect to booking, then normal_chat
    ├─ User: "tidak" → normal_chat
    └─ User: "unclear" → ask again
    ↓
normal_chat (resume)
```

## Core Files

```
app/services/
├── chatbot_service.py           ← Main entry point
├── conversation_state_service.py ← State handlers
├── article_retrieval.py         ← TAHAP 1: TF-IDF articles
├── emotion_detector.py          ← TAHAP 2: Emotional scoring
└── ...

app/screening/
└── engine.py                    ← TAHAP 3: Assessment engine

app/models/
├── user.py                      ← Has conversation_state column
├── article.py
├── screening.py                 ← ScreeningResult, etc.
└── ...
```

## Key Classes & Methods

### ChatbotService

```python
ChatbotService.process_message(message, user_id)
    └─ Entry point for all chat messages
    └─ Calls all 6 layers in order
    └─ Returns response dict
```

### ConversationStateService

```python
ConversationStateService.get_user_state(user_id)
    └─ Get current state ('normal_chat', 'offering_screening', etc.)

ConversationStateService.set_user_state(user_id, state)
    └─ Update state in database

ConversationStateService.handle_offering_screening_state(user_id, message)
    └─ Parse yes/no for screening offer
    └─ Start screening if accepted

ConversationStateService.handle_screening_in_progress_state(user_id, message)
    └─ Process answer (numeric score)
    └─ Return next question or results

ConversationStateService.handle_booking_offered_state(user_id, message)
    └─ Parse yes/no for booking recommendation
    └─ Return booking redirect or resume message
```

### EmotionDetector

```python
EmotionDetector.calculate_emotional_score(message)
    └─ Returns: int (0-20+)
    └─ Scores keywords, handles negations

EmotionDetector.is_high_risk(score)
    └─ Returns: bool (True if score >= 5)

EmotionDetector.get_risk_level(score)
    └─ Returns: 'none'|'low'|'medium'|'high'|'crisis'
```

### ScreeningEngine

```python
ScreeningEngine.start_screening(user_id, instrument_code='phq9')
    └─ Initialize session, return first question
    └─ Instruments: 'phq9', 'gad7', 'isi'

ScreeningEngine.process_answer(user_id, answer_value)
    └─ Store answer, return next question or results
    └─ answer_value: int (0-3 or 0-4 depending on instrument)

ScreeningEngine.get_screening_progress(user_id)
    └─ Get progress without modifying state

ScreeningEngine.has_active_screening(user_id)
    └─ Returns: bool
```

### ArticleRetrievalService

```python
ArticleRetrievalService.initialize()
    └─ Called at app startup
    └─ Loads articles and fits TF-IDF

ArticleRetrievalService.find_best_article(message, threshold=0.3)
    └─ Returns: (article, similarity_score) or (None, None)
    └─ Only returns if similarity >= threshold

ArticleRetrievalService.reload_articles()
    └─ Refresh cache when articles change
```

## Response Structure

All responses include these fields:

```json
{
  "source": "state|emotional_detection|crisis|faq|kb|article|ai",
  "message": "User-facing response text",
  "state": "current conversation state",
  "action": "what frontend should do",
  ...additional fields based on source...
}
```

### Possible Actions

```
LAYER 0 (State):
  - "offer_screening" → Show screening offer
  - "redirect_to_booking" → Go to booking page
  - "resume_normal_chat" → Continue chat
  - "awaiting_answer" → Wait for user input

LAYER 1 (Crisis):
  - "crisis_detected" → Show hotline + resources

LAYER 2-6 (Standard):
  - Implicit "respond" (show message)
```

## Common Response Examples

### High Emotion, Offer Screening
```json
{
  "source": "emotional_detection",
  "state": "offering_screening",
  "action": "offer_screening",
  "message": "Saya melihat Anda sedang mengalami tekanan berat...",
  "emotional_score": 12,
  "confidence_score": 0.9
}
```

### Screening Question
```json
{
  "source": "state",
  "state": "screening_in_progress",
  "action": "awaiting_answer",
  "message": "Dalam dua minggu terakhir, kehilangan minat pada hal-hal yang biasanya Anda nikmati?",
  "options": [
    {"text": "Tidak sama sekali", "score": 0},
    {"text": "Beberapa hari", "score": 1},
    ...
  ],
  "progress_percentage": 33
}
```

### Screening Result with Booking Offer
```json
{
  "source": "state",
  "state": "booking_offered",
  "action": "redirect_to_booking",
  "screening_complete": true,
  "result": {
    "total_score": 15,
    "category": "Moderate Depression",
    "risk_level": "high"
  },
  "message": "Berdasarkan hasil screening, kami merekomendasikan...",
  "booking_link": "/booking"
}
```

### User Declines Booking
```json
{
  "source": "state",
  "state": "normal_chat",
  "action": "resume_normal_chat",
  "message": "Saya mengerti. Anda bisa membuat jadwal kapan saja..."
}
```

## Emotional Keywords

### Scoring: +1 (Low Distress)
```
sedih, sad, unhappy, lelah, tired, kosong, empty, takut, afraid,
cemas, anxiety, marah, angry, kecewa, disappointed
```

### Scoring: +2 (Medium Distress)
```
putus asa, hopeless, tidak berguna, useless, bunuh diri, suicide,
tidak ada harapan, no future, bosan hidup, fed up
```

### Scoring: +5 (High/Crisis)
```
ingin menyerah, give up, ingin mati, want to die, ingin bunuh diri,
want to kill myself, tidak ingin hidup, don't want to live
```

## Screening Instruments

### PHQ-9 (Depression)
- 9 questions
- Scores: 0-27
- High risk: 15+
- Thresholds: 0-4=low, 5-14=medium, 15+=high

### GAD-7 (Anxiety)
- 7 questions  
- Scores: 0-21
- High risk: 10+
- Thresholds: 0-4=low, 5-9=medium, 10+=high

### ISI (Insomnia)
- 7 questions
- Scores: 0-28
- High risk: 15+
- Thresholds: 0-7=low, 8-14=medium, 15+=high

## Testing Commands

### Test Emotional Detection
```
User: "Aku sangat sedih dan putus asa"
Expected: Screening offer (emotional_score = 2 + 2 = high)
```

### Test High Risk Screening
```
User accepts screening → Answers scoring 10+ total
Expected: Booking offer (risk_level = high)
```

### Test Article Retrieval
```
User: "Bagaimana cara mengatasi stress?"
Expected: Relevant article if match >= 0.5 similarity
```

### Test Booking Acceptance
```
State: booking_offered
User: "ya, saya tertarik"
Expected: Redirect to booking page
```

## Database Schema (No Changes)

**User model** - Already has:
```python
conversation_state: String (values: 'normal_chat', 'offering_screening', 
                           'screening_in_progress', 'booking_offered')
```

**ScreeningResult model** - Already created:
```python
id, user_id, screening_id, total_score, category_result, created_at
```

## Logs to Monitor

```python
logger.info(f"High emotional distress detected (score {score})")
logger.info(f"User {user_id} accepted screening offer")
logger.info(f"Screening completed for user {user_id}, risk_level: {level}")
logger.info(f"User {user_id} accepted booking offer")
logger.warning(f"Unclear booking response from user {user_id}: '{msg}'")
```

## Common Issues & Solutions

| Issue | Check | Solution |
|-------|-------|----------|
| Screening never starts | User state | Is state actually `screening_in_progress`? |
| Booking offer not shown | Risk level | Is score >= 10? (high risk threshold) |
| Article returns but shouldn't | Similarity | Is threshold <= 0.5? Adjust LAYER 4 |
| Emotion never triggers | Keywords | Add keyword to EMOTIONAL_KEYWORDS dict |
| State stuck in booking_offered | Answer parsing | User must say clear "ya" or "tidak" |

## Deployment Steps

1. **Backend Only** (Done ✓):
   - ✓ TAHAP 1: Article Retrieval added
   - ✓ TAHAP 2: Emotion Detection added
   - ✓ TAHAP 3: Screening Engine added
   - ✓ TAHAP 4: Booking Offered added
   - ✓ All services integrated to ChatbotService
   - ✓ State handlers updated

2. **Frontend TODO**:
   - [ ] Handle `redirect_to_booking` action
   - [ ] Display screening questions & options
   - [ ] Parse numeric answers
   - [ ] Show screening results
   - [ ] Trigger booking redirect link

3. **Testing TODO**:
   - [ ] Unit tests for each service
   - [ ] Integration tests for state machine
   - [ ] E2E tests for full user journeys
   - [ ] Performance tests for TF-IDF

4. **Monitoring TODO**:
   - [ ] Track emotional score distribution
   - [ ] Monitor screening completion rates
   - [ ] Track booking conversion rates
   - [ ] Alert on crisis detection

## Files Modified

```
✓ app/services/conversation_state_service.py
  - Added: handle_booking_offered_state()
  - Modified: handle_screening_in_progress_state() to set booking_offered state

✓ app/services/chatbot_service.py
  - Modified: _check_conversation_state() to handle booking_offered
```

## Files Created

```
✓ app/services/article_retrieval.py
✓ app/services/emotion_detector.py
✓ app/screening/engine.py
✓ ARTICLE_RETRIEVAL_IMPLEMENTATION.md
✓ EMOTIONAL_SCORING_IMPLEMENTATION.md
✓ SCREENING_ENGINE_IMPLEMENTATION.md
✓ BOOKING_OFFERED_IMPLEMENTATION.md
✓ COMPLETE_CHAT_SYSTEM.md
✓ QUICK_REFERENCE.md (this file)
```

## Next Steps

1. **Frontend Integration**: Handle booking redirect and screening UI
2. **Testing**: Unit, integration, and E2E tests
3. **Monitoring**: Setup logging and analytics
4. **Iteration**: Gather user feedback and improve
5. **Enhancement**: Add more instruments, improve keywords, etc.

---

For detailed documentation, see the full implementation docs:
- `COMPLETE_CHAT_SYSTEM.md` - Full architecture overview
- `ARTICLE_RETRIEVAL_IMPLEMENTATION.md` - TAHAP 1 details
- `EMOTIONAL_SCORING_IMPLEMENTATION.md` - TAHAP 2 details
- `SCREENING_ENGINE_IMPLEMENTATION.md` - TAHAP 3 details
- `BOOKING_OFFERED_IMPLEMENTATION.md` - TAHAP 4 details

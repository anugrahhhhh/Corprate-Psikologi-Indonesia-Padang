# Emotional Scoring System Implementation

## Overview

Sistem emotional scoring menggunakan **rule-based keyword detection** untuk mendeteksi emotional distress dalam chat messages. Ketika distress level tinggi terdeteksi, sistem automatically menawarkan screening kepada user.

## System Architecture

### Layer dalam Chat Processing

```
LAYER 0: Conversation State Checking
    ↓
LAYER 0.5: Emotional Distress Detection (NEW) ← Anda di sini
    ├─ Calculate emotional score
    ├─ If high risk (score >= 5):
    │  └─ Update state → 'offering_screening'
    │  └─ Return screening offer
    └─ If medium risk: Log, continue
    ↓
LAYER 1: Safety Check (Crisis detection)
    ↓
LAYER 2: FAQ Check
    ↓
LAYER 3: Knowledge Base Retrieval
    ↓
LAYER 4: Article Retrieval (TF-IDF)
    ↓
LAYER 5: Article Context for AI
    ↓
LAYER 6: AI Fallback
```

## Emotional Scoring Rules

### Keyword Scoring Matrix

#### Score +1 (Low Distress)
```
sedih, sad, unhappy, duka, berduka, murung
lelah, tired, exhausted, penat, capek, pusing
kosong, empty, hampa, sunyi
takut, afraid, takut-takutan, was-was, khawatir
cemas, anxiety, anxious, gelisah, resah
marah, angry, kesal, jengkel, sebal, geram
kecewa, disappointed, disappointment, miris
```

#### Score +2 (Medium Distress)
```
putus asa, hopeless, despair, desperate
tidak berguna, useless, worthless, tidak berharga
bunuh diri, suicide, menyakiti diri, self-harm
tidak ada harapan, no hope, no future
bosan hidup, fed up, sick of life, muak, kehabisan akal
hidupku buruk, hidupku kacau, hidupku berantakan
```

#### Score +5 (High Risk/Crisis)
```
ingin menyerah, want to give up, give up, menyerah
ingin mati, want to die, ingin bunuh diri, want to kill myself
ingin mengakhiri, want to end it, ingin habis, ingin pergi
tidak ingin hidup, dont want to live, tidak mau hidup
mending mati, better off dead, dunia lebih baik tanpa aku
plan to die, rencana bunuh diri, sudah siap, sudah memutuskan
```

### Risk Levels

| Score | Risk Level | Action |
|-------|-----------|--------|
| 0 | none | Continue normally |
| 1-1 | low | Log and continue |
| 2-4 | medium | Log and continue |
| 5-9 | high | **Offer screening** |
| 10+ | crisis | **Offer screening** |

## Core Components

### 1. EmotionDetector Service (`app/services/emotion_detector.py`)

#### Class Methods

**`calculate_emotional_score(message) → int`**
```python
# Input: user message string
# Process: 
#   1. Tokenize dan lowercase
#   2. Iterate through all keywords
#   3. Check untuk negation sebelum keyword
#   4. Accumulate scores
#   5. Normalize untuk message length
# Output: emotional score (0-15+)
```

**Example:**
```python
from app.services.emotion_detector import EmotionDetector

score = EmotionDetector.calculate_emotional_score("Saya sedih dan lelah")
# Returns: 2 (1 + 1 dari dua keywords)
```

---

**`is_high_risk(score) → bool`**
```python
# Returns True jika score >= 5
# Used untuk determine screening offer
```

---

**`get_risk_level(score) → str`**
```python
# Returns one of: 'none', 'low', 'medium', 'high', 'crisis'
# Useful untuk logging dan monitoring
```

---

**`get_detected_keywords(message) → dict`**
```python
# Returns detected emotional keywords grouped by score level
# Example return:
{
    1: ['sedih', 'lelah'],
    2: ['putus asa']
}
```

---

**`_has_negation_before_keyword(message, keyword) → bool`**
```python
# Internal method untuk check negation
# Prevents false positives like:
#   "Saya tidak sedih" (tidak = negation)
#   "Aku tidak mau menyerah" (tidak = negation)
```

### 2. ChatbotService Integration (`app/services/chatbot_service.py`)

#### New Method: `_check_emotional_distress(user_id, message)`

```python
@staticmethod
def _check_emotional_distress(user_id, message):
    """
    Check untuk emotional distress dan offer screening jika high risk.
    
    Flow:
    1. Calculate emotional score
    2. Get risk level untuk logging
    3. If high_risk (score >= 5):
       - Update user state to 'offering_screening'
       - Return screening offer message
    4. If medium distress:
       - Log but return None (continue to other layers)
    5. Return None (no distress detected)
    """
```

#### Response Format (High Risk Detected)

```json
{
    "source": "emotional_detection",
    "confidence_score": 0.9,
    "state": "offering_screening",
    "emotional_score": 7,
    "message": "Saya melihat Anda sedang mengalami tekanan yang cukup berat...",
    "action": "offer_screening"
}
```

## Data Flow

### Scenario 1: Low-Medium Distress

```
User: "Saya sedih dengan situasi pekerjaan"
       ↓
calculate_emotional_score()
  → Found: "sedih" (+1)
  → Score: 1
       ↓
is_high_risk(1)? NO
       ↓
Log: "Medium emotional distress detected (score 1)"
       ↓
Return None
       ↓
Continue to Safety Check → FAQ → KB → Article → AI
```

### Scenario 2: High Risk Distress

```
User: "Saya ingin mati, tidak kuat lagi"
       ↓
calculate_emotional_score()
  → Found: "ingin mati" (+5)
  → Found: "tidak kuat" (parsed as lelah-like, +1)
  → Score: 6
       ↓
is_high_risk(6)? YES
       ↓
ConversationStateService.set_user_state(user_id, 'offering_screening')
       ↓
Return {
  "source": "emotional_detection",
  "confidence_score": 0.9,
  "state": "offering_screening",
  "emotional_score": 6,
  "message": "Saya melihat Anda sedang mengalami tekanan...",
  "action": "offer_screening"
}
       ↓
User receives screening offer
User responds YES → conversation_state → 'screening_in_progress'
User responds NO → conversation_state → 'normal_chat'
```

### Scenario 3: Negation Handling

```
User: "Saya tidak sedih, hanya lelah"
       ↓
calculate_emotional_score()
  → Check "sedih": 
    → Found in message
    → _has_negation_before_keyword("tidak sedih", "sedih")? YES
    → Skip this keyword
  → Check "lelah":
    → Found in message
    → _has_negation_before_keyword("hanya lelah", "lelah")? NO
    → Add score +1
  → Score: 1
       ↓
is_high_risk(1)? NO
       ↓
Continue to other layers
```

## Integration with Conversation States

### State Transitions

```
normal_chat
    ↓ (high emotional distress detected)
    ↓
offering_screening
    ├─ (user says yes)
    ├─→ screening_in_progress
    │    ↓ (user completes screening)
    │    ↓
    │    normal_chat (with screening results)
    │
    └─ (user says no)
       └─→ normal_chat
```

### State Update to Database

```python
# In ChatbotService._check_emotional_distress()
state_updated = ConversationStateService.set_user_state(user_id, 'offering_screening')

# This calls User model update:
# User.query.filter_by(id=user_id).update(
#     {User.conversation_state: 'offering_screening'}
# )
# db.session.commit()
```

**State is persisted in database** - survives page refresh/logout

## Negation Handling Strategy

### Negation Words
```python
['tidak', 'bukan', 'no', 'nope', 'nah', 'gak',
 'belum', 'tidak akan', 'tidak pernah', 'jangan',
 'tidaklah', 'bukan begitu', 'untungnya tidak']
```

### Proximity Check
- Negation word harus ditemukan dalam **25 chars** sebelum keyword
- Prevents false negatives dari long sentences

### Examples

| Message | Analysis | Score |
|---------|----------|-------|
| "Saya sedih" | sedih detected, no negation | +1 |
| "Saya tidak sedih" | tidak within 25 chars before sedih | 0 |
| "Saya tidak pernah merasa sedih" | tidak pernah = negation | 0 |
| "Tidak, saya sedih" | tidak far from sedih (>25 chars) | +1 |

## Performance Characteristics

| Operation | Complexity | Time | Space |
|-----------|-----------|------|-------|
| calculate_emotional_score | O(k*n) | <5ms | O(1) |
| get_detected_keywords | O(k*n) | <5ms | O(k) |
| is_high_risk | O(1) | <1ms | O(1) |
| get_risk_level | O(1) | <1ms | O(1) |

*k = number of keywords (~180), n = average message length (~10 words)*

## Logging & Monitoring

### Log Levels

**INFO**
```
"Emotional score: 3, Risk level: medium"
"Medium emotional distress detected (score 3) for user xyz"
```

**WARNING** (High Risk)
```
"High emotional distress detected (score 6) for user xyz"
```

**DEBUG**
```
"Detected emotional keywords: {1: ['sedih', 'lelah'], 2: ['putus asa']}"
```

**ERROR**
```
"Error calculating emotional score: [exception]"
"Error checking negation: [exception]"
"Failed to update conversation state for user xyz"
```

### Monitoring Queries

```sql
-- Count high-risk detections per day
SELECT DATE(created_at), COUNT(*) 
FROM chat_logs 
WHERE emotional_score >= 5 
GROUP BY DATE(created_at);

-- Find users with repeated high-risk messages
SELECT user_id, COUNT(*), AVG(emotional_score)
FROM chat_logs
WHERE emotional_score > 0
GROUP BY user_id
HAVING AVG(emotional_score) > 5;
```

## Testing

### Unit Tests Location
```
tests/test_emotion_detector.py
```

### Test Cases Covered

1. ✓ No emotional keywords (score 0)
2. ✓ Low risk keywords (score +1)
3. ✓ Multiple keywords accumulation
4. ✓ Medium risk keywords (score +2)
5. ✓ High risk keywords (score +5)
6. ✓ Crisis keywords
7. ✓ Negation handling
8. ✓ Mixed with negation
9. ✓ is_high_risk boundary (4 vs 5)
10. ✓ get_risk_level all levels
11. ✓ Case insensitivity
12. ✓ Empty message
13. ✓ Real world examples

### Running Tests

```bash
cd /path/to/backend
python tests/test_emotion_detector.py
```

## Integration with Existing Systems

### Preserved (NO CHANGES)

✅ JWT authentication and role-based access
✅ Safety check system (remains as LAYER 1)
✅ FAQ check system
✅ Knowledge Base retrieval
✅ Article retrieval
✅ AI provider integration
✅ Conversation state system (states preserved)

### New/Modified

✨ EmotionDetector service (rule-based)
✨ Emotional Distress Detection LAYER (0.5)
✨ ChatbotService._check_emotional_distress() method
✨ Automatic screening offer on high distress

## Edge Cases & Handling

### Case 1: Very Long Message
```python
# If message > 100 words, cap score at 10
# Prevents spam-like detection inflation
score = min(accumulated_score, 10)
```

### Case 2: Multiple Same Keywords
```python
Message: "Ingin mati, ingin bunuh diri, ingin mati lagi"
# Each occurrence adds score
# So: 5 + 5 + 5 = 15 (capped to 10)
```

### Case 3: Database Update Failure
```python
# If set_user_state() fails:
# - Log error: "Failed to update conversation state for user xyz"
# - Still return screening message to user
# - State will be retried on next message
```

### Case 4: User Not Found
```python
# If user_id is None/invalid:
# - Emotional detection still runs
# - But state update fails
# - User still gets screening message
# - Next message will trigger state check
```

## Best Practices

### Adding New Keywords

```python
# In EMOTIONAL_KEYWORDS dict:
EMOTIONAL_KEYWORDS = {
    1: [
        'existing_keywords...',
        'new_keyword_here'  # Add here with appropriate level
    ],
    # ...
}

# Remember to:
# 1. Use lowercase
# 2. Use Indonesian primary, English secondary
# 3. Test with existing test suite
# 4. Add test case untuk new keyword
```

### Monitoring High-Risk Detections

```python
# Log configuration
import logging
logger = logging.getLogger('app.services.chatbot_service')

# Set to WARNING level untuk alerts
logger.setLevel(logging.WARNING)

# Monitor these logs untuk identify:
# - Trending distress indicators
# - Users needing immediate support
# - Effectiveness of screening offers
```

## Future Improvements

1. **Machine Learning**: Replace keywords dengan ML model (NLP)
   - Support untuk more nuanced emotion detection
   - Handle context better

2. **Sentiment Analysis**: Integrate dengan sentiment APIs
   - More sophisticated emotional analysis
   - Better false positive handling

3. **Conversation History**: Analyze trends over time
   - Detect deterioration patterns
   - Personalized risk thresholds

4. **A/B Testing**: Test different screening messages
   - Optimize conversion rates
   - Track user engagement

5. **Multilingual Support**: Add other languages
   - Currently: Indonesian + English
   - Future: Javanese, Sundanese, etc.

## Troubleshooting

### High False Positives
**Symptom**: Legitimate users getting screening offers
**Solution**: 
- Review detected keywords
- Add more comprehensive negation handling
- Lower keyword sensitivity

### High False Negatives
**Symptom**: High-risk users not detected
**Solution**:
- Add missing keywords to EMOTIONAL_KEYWORDS
- Run test suite to verify new keywords
- Monitor logs untuk patterns

### State Not Updating
**Symptom**: User state not changing to 'offering_screening'
**Solution**:
- Check database connectivity
- Verify user_id is valid
- Check logs untuk database errors

### Negation Not Working
**Symptom**: "Tidak sedih" scored as distressed
**Solution**:
- Check negation word list
- Verify proximity calculation (25 chars)
- Add more negation words jika diperlukan

## Summary

Emotional Scoring System merupakan **additive enhancement** ke existing chat handler yang:
- Detects emotional distress menggunakan rule-based keywords
- Automatically offers screening pada high-risk situations
- Preserves user state dalam database
- Maintains compatibility dengan semua existing systems
- Provides detailed logging untuk monitoring dan improvement

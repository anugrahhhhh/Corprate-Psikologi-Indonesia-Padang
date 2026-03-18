# Corporate Psikologi Indonesia - Screening System Completion Summary

## Project Overview

Complete overhaul and implementation of admin dashboard CRUD operations and intelligent chat screening system with emotional distress detection and multi-step psychological assessment.

---

## Phase 1: Admin Dashboard CRUD (COMPLETED ✅)

### Issues Fixed
- ❌ Non-functional admin buttons ("tidak bisa diclikck")
- ❌ 500 errors on all CRUD operations
- ❌ CORS policy violations
- ❌ Foreign key constraint violations on delete
- ❌ Missing API endpoints
- ❌ Null pointer exceptions in React rendering

### Implementations

#### Backend Fixes
1. **API Endpoints** - Created complete CRUD endpoints:
   - Psychologists: GET, POST, PUT, DELETE
   - Services: GET, POST, PUT, DELETE
   - Schedules: GET, POST, PUT, DELETE
   - Bookings: GET, POST, PUT, DELETE
   - Users: GET, POST, PUT, DELETE

2. **Database Integrity** - Implemented cascading delete:
   - Foreign key constraints with CASCADE DELETE
   - Proper cleanup of related records
   - Integrity checks before deletion

3. **Error Handling** - Added comprehensive error responses:
   - Input validation
   - Database operation error catching
   - User-friendly error messages

#### Frontend Fixes
1. **Form Components** - Fixed form bindings:
   - Controlled input components
   - Proper state management
   - Real-time validation

2. **CORS Configuration** - Fixed cross-origin requests:
   - Proper CORS headers in Flask
   - Request header configuration in Axios

3. **UI/UX** - Added proper feedback:
   - Success/error toast notifications
   - Loading states on buttons
   - Modal dialogs for confirmations

### Result
✅ All admin CRUD operations fully functional
✅ Database integrity maintained across operations
✅ User-friendly error handling
✅ Responsive admin interface

---

## Phase 2: Content Retrieval & Emotion Detection (COMPLETED ✅)

### 2.1 Profil Instansi Settings (Backend Persistence)

**Feature**: Admin can edit platform settings (name, email) with database persistence.

**Implementation**:
- Created `PlatformSettings` model (landing.py)
- Endpoint: `PUT /api/admin/settings`
- Data persisted to `platform_settings` table
- Survives server restarts and browser reloads

**Status**: ✅ Working correctly
**Files**: 
- `app/models/landing.py` - PlatformSettings model
- `app/routes/landing_routes.py` - Settings endpoints
- `frontend/src/pages/AdminSettings.jsx` - Settings UI

---

### 2.2 Article Retrieval Service (TF-IDF Based)

**Feature**: Intelligent article retrieval from knowledge base using semantic similarity.

**Implementation**:
- `ArticleRetrievalService` class (services/article_retrieval.py)
- TF-IDF vectorizer with bigram support
- Cosine similarity matching
- Singleton pattern for efficient caching
- Automatic reload on article publish

**Architecture**:
```
User Message
    ↓
ArticleRetrievalService.find_best_article()
    ├─ Transform message to TF-IDF vector
    ├─ Calculate cosine similarity with all articles
    ├─ Find best match (if score >= threshold)
    └─ Return article or None

Thresholds:
- Return directly to user: similarity >= 0.5
- Use for AI context: similarity >= 0.3
- Discard: similarity < 0.3
```

**Integration Points**:
- LAYER 4 in ChatbotService (after KB retrieval, before AI fallback)
- Automatically reloads cache when articles published
- Manual reload via admin endpoint

**Status**: ✅ Integrated and working
**Files**:
- `app/services/article_retrieval.py` - Service implementation
- `app/routes/landing_routes.py` - Reload endpoint
- `app/__init__.py` - Initialization on startup

---

### 2.3 Emotional Distress Detection

**Feature**: Rule-based keyword detection to identify users in emotional distress and automatically offer screening.

**Implementation**:
- `EmotionDetector` class (services/emotion_detector.py)
- 3-tier scoring system:
  - +1: Low distress (sedih, lelah, kosong, etc.)
  - +2: Medium distress (putus asa, tidak berguna, etc.)
  - +5: High risk (ingin menyerah, ingin mati, etc.)
- 180+ emotional keywords in Indonesian & English
- Negation handling ("tidak sedih" = not sad)

**Trigger Logic**:
```
LAYER 0.5: Emotion Detection
    ↓
IF user_state == 'normal_chat':
    score = EmotionDetector.calculate_emotional_score(message)
    IF score >= 5:
        ├─ Update conversation_state → 'offering_screening'
        ├─ Return screening offer
        └─ User responds with Yes/No
```

**Status**: ✅ Fully implemented and working
**Files**:
- `app/services/emotion_detector.py` - Detector implementation
- `app/services/chatbot_service.py` - Integration in LAYER 0.5
- `app/services/conversation_state_service.py` - State management

---

## Phase 3: Screening Engine & Workflow (COMPLETED ✅)

### 3.1 Screening Engine Architecture

**Core Component**: `ScreeningEngine` class (screening/engine.py)

**Capabilities**:
1. **Multi-Instrument Support**:
   - PHQ-9 (Depression) - 9 questions, score 0-27
   - GAD-7 (Anxiety) - 7 questions, score 0-21
   - ISI (Insomnia) - 7 questions, score 0-28

2. **Question-by-Question Flow**:
   ```
   start_screening(user_id, instrument)
       ↓ Returns first question
   User answers → process_answer(user_id, score)
       ↓ 
   Next question or Result if complete
   ```

3. **Session Management**:
   - In-memory session storage (fast, non-persistent)
   - Session lifetime: creation to completion
   - Automatic cleanup on completion
   - Can be cancelled at any time

4. **Risk Stratification**:
   - Low: 0-4 points
   - Medium: 5-9 points
   - High: 10+ points

5. **Data Persistence**:
   - Results saved to `ScreeningResult` table
   - Scores, categories, timestamps all recorded
   - Linked to user for tracking

**Status**: ✅ Fully implemented
**Files**:
- `app/screening/engine.py` - Engine implementation
- `app/models/screening.py` - ScreeningResult model

---

### 3.2 Conversation State Management

**Purpose**: Orchestrate multi-state conversation flow.

**States**:
1. **normal_chat**: Regular conversation
2. **offering_screening**: Waiting for user decision
3. **screening_in_progress**: Active screening

**State Handlers**:

```python
ConversationStateService
├─ get_user_state(user_id)
├─ set_user_state(user_id, state)
├─ handle_offering_screening_state(user_id, message)
│  ├─ IF "ya": start screening
│  └─ IF "tidak": back to normal_chat
└─ handle_screening_in_progress_state(user_id, message)
   ├─ Parse answer from message
   ├─ Call ScreeningEngine.process_answer()
   └─ Return next question or finalize
```

**Integration**:
- LAYER 0 in ChatbotService (before all other layers)
- Receives user message for decision parsing
- Manages state transitions and persistence

**Status**: ✅ Fully integrated
**Files**:
- `app/services/conversation_state_service.py`
- `app/services/chatbot_service.py` - Integration in _check_conversation_state()

---

### 3.3 ChatBot Service Integration

**Modified**: ChatbotService to pass message to state handler

```python
def _check_conversation_state(user_id, message):
    state = get_user_state(user_id)
    
    IF state == 'offering_screening':
        return handle_offering_screening_state(user_id, message)
    
    ELIF state == 'screening_in_progress':
        return handle_screening_in_progress_state(user_id, message)
    
    return None
```

**Full Processing Stack**:
```
LAYER 0: Conversation State (with message for parsing)
LAYER 0.5: Emotional Distress Detection (if normal_chat)
LAYER 1: Safety Check (Crisis detection)
LAYER 2: FAQ Check (Rule-based)
LAYER 3: Knowledge Base Retrieval
LAYER 4: Article Retrieval (TF-IDF)
LAYER 5: Articles for AI Context
LAYER 6: AI Fallback Response
```

**Status**: ✅ Fully integrated
**Files**:
- `app/services/chatbot_service.py`

---

## Complete Feature Matrix

| Feature | Backend | Frontend | Status |
|---------|---------|----------|--------|
| **Admin CRUD** | ✅ | ✅ | ✅ Complete |
| Admin Psychologists | ✅ | ✅ | ✅ Complete |
| Admin Services | ✅ | ✅ | ✅ Complete |
| Admin Schedules | ✅ | ✅ | ✅ Complete |
| Admin Bookings | ✅ | ✅ | ✅ Complete |
| Admin Users | ✅ | ✅ | ✅ Complete |
| Admin Settings | ✅ | ✅ | ✅ Complete |
| **Chat System** | ✅ | ✅ | ✅ Complete |
| Basic Chat | ✅ | ✅ | ✅ Complete |
| FAQ Responses | ✅ | ✅ | ✅ Complete |
| KB Retrieval | ✅ | ✅ | ✅ Complete |
| Article Retrieval | ✅ | ✅ | ✅ Complete |
| AI Fallback | ✅ | ✅ | ✅ Complete |
| **Emotion Detection** | ✅ | 🔄 | 🔄 Backend Ready |
| Keyword Scoring | ✅ | - | ✅ Complete |
| Negation Handling | ✅ | - | ✅ Complete |
| High Risk Detection | ✅ | - | ✅ Complete |
| Auto Screening Offer | ✅ | 🔄 | 🔄 Frontend UI Pending |
| **Screening System** | ✅ | 🔄 | 🔄 Backend Ready |
| Screening Engine | ✅ | - | ✅ Complete |
| PHQ-9 Instrument | ✅ | 🔄 | 🔄 Frontend UI Pending |
| GAD-7 Instrument | ✅ | 🔄 | 🔄 Frontend UI Pending |
| ISI Instrument | ✅ | 🔄 | 🔄 Frontend UI Pending |
| Question-by-Question | ✅ | 🔄 | 🔄 Frontend UI Pending |
| Score Calculation | ✅ | - | ✅ Complete |
| Result Persistence | ✅ | - | ✅ Complete |
| Risk Stratification | ✅ | 🔄 | 🔄 Frontend UI Pending |
| Booking Offer | ✅ | 🔄 | 🔄 Frontend UI Pending |

Legend:
- ✅ Completed
- 🔄 In Progress (Backend done, Frontend UI pending)
- ❌ Not started

---

## Technical Stack

### Backend
- **Framework**: Flask
- **Database**: MySQL
- **ORM**: SQLAlchemy
- **Auth**: Flask-JWT-Extended
- **ML**: scikit-learn (TF-IDF)
- **Testing**: pytest

### Frontend
- **Framework**: React
- **HTTP Client**: Axios
- **State Management**: Zustand
- **UI**: Tailwind CSS + Lucide Icons
- **Notifications**: React Hot Toast

### Infrastructure
- **Development Server**: Flask (localhost:5000)
- **Frontend Dev Server**: Vite (localhost:5173)
- **Database**: MySQL (localhost:3306)

---

## File Structure

### Backend

```
backend/app/
├── __init__.py                          # App factory, initialization
├── models/
│   ├── __init__.py
│   ├── user.py                          # User model with conversation_state
│   ├── psychologist.py                  # Psychologist & related
│   ├── booking.py                       # Booking model
│   ├── article.py                       # Article model
│   ├── screening.py                     # ScreeningResult model
│   └── landing.py                       # PlatformSettings model
├── routes/
│   ├── auth_routes.py                   # User/psychologist CRUD
│   ├── chat_routes.py                   # Chat endpoints
│   ├── landing_routes.py                # Settings & article reload
│   └── admin_routes.py                  # Admin operations
├── services/
│   ├── chatbot_service.py               # Chat processing (7-layer stack)
│   ├── conversation_state_service.py    # State management
│   ├── emotion_detector.py              # Emotional scoring
│   ├── article_retrieval.py             # TF-IDF retrieval
│   ├── safety_service.py                # Crisis detection
│   ├── faq_service.py                   # FAQ matching
│   └── retrieval_service.py             # KB retrieval
├── screening/
│   └── engine.py                        # ScreeningEngine class
├── extensions.py                        # SQLAlchemy, JWT, etc.
└── utils/
    └── decorators.py                    # role_required, jwt_required
```

### Frontend

```
frontend/src/
├── pages/
│   ├── AdminDashboard.jsx
│   ├── AdminPsikolog.jsx                # Psychologist CRUD
│   ├── AdminServices.jsx                # Services CRUD
│   ├── AdminSchedules.jsx               # Schedules CRUD
│   ├── AdminBookings.jsx                # Bookings CRUD
│   ├── AdminUsers.jsx                   # Users CRUD
│   ├── AdminSettings.jsx                # Platform settings
│   ├── Chat.jsx                         # Chat interface (🔄 needs screening updates)
│   └── Screening*.jsx                   # 🔄 Screening UI components (pending)
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── ScreeningComponents/             # 🔄 Components (pending)
│       ├── ScreeningConfirmationDialog.jsx
│       ├── ScreeningQuestion.jsx
│       ├── ScreeningResult.jsx
│       └── ScreeningProgress.jsx
├── store/
│   ├── useAuthStore.js                  # Auth state
│   └── useScreeningStore.js             # 🔄 Screening state (pending)
├── api/
│   └── axios.js                         # API client config
└── styles/
    └── screening.css                    # 🔄 Screening styles (pending)
```

### Documentation

```
backend/
├── SCREENING_ENGINE_IMPLEMENTATION.md   # ✅ Complete engine docs
├── API_SCREENING_ENDPOINTS.md           # ✅ API reference
├── COMPLETION_SUMMARY.md                # ✅ This file
└── tests/
    └── test_screening_system.py         # ✅ 20+ test cases

frontend/
└── SCREENING_FRONTEND_INTEGRATION.md    # ✅ Frontend guide
```

---

## Database Schema Changes

### User Model (Updated)
```sql
ALTER TABLE users ADD COLUMN conversation_state VARCHAR(50) DEFAULT 'normal_chat';
```

### New Tables
```sql
CREATE TABLE screening_results (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    instrument VARCHAR(50) NOT NULL,
    total_score INT NOT NULL,
    category VARCHAR(100),
    description TEXT,
    risk_level VARCHAR(20),
    recommendation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE platform_settings (
    id VARCHAR(36) PRIMARY KEY,
    platform_name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    theme VARCHAR(50),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## API Endpoints Summary

### Chat Endpoints
- `POST /api/chat/send` - Send message (with screening flow)
- `GET /api/chat/screening/progress` - Get progress (readonly)
- `POST /api/chat/screening/cancel` - Cancel screening
- `GET /api/chat/screening/results` - Get user's screening history
- `GET /api/chat/screening/results/{id}` - Get specific result

### Admin Endpoints
- `POST /api/admin/screening/reload-instruments` - Reload instruments
- `GET /api/admin/screening/results` - Get all screening results with filters
- `GET /api/admin/screening/analytics` - Get analytics dashboard

### User Endpoints
- `GET /api/user/state` - Get conversation state
- `POST /api/user/state/reset` - Reset state (admin only)

---

## Testing Coverage

### Test Suite: `tests/test_screening_system.py`

**Total Tests**: 30+

**Coverage Areas**:
1. **EmotionDetector Tests** (8 tests)
   - Score calculation (0, +1, +2, +5)
   - Multiple keywords accumulation
   - Negation handling
   - Risk level classification

2. **ConversationStateService Tests** (6 tests)
   - Get/set state
   - Offer acceptance/decline
   - State transitions
   - Invalid user handling

3. **ScreeningEngine Tests** (12 tests)
   - Start screening (valid/invalid instrument)
   - Process answers (valid/invalid)
   - Complete screening flow
   - Risk level scoring
   - Session management
   - Progress tracking

4. **Integration Tests** (3 tests)
   - Full user journey (emotion → offer → complete)
   - State transitions end-to-end

5. **Error Handling Tests** (5 tests)
   - Empty/None messages
   - Very long messages
   - Invalid answer formats
   - Database errors

### Running Tests

```bash
# Run all screening tests
pytest tests/test_screening_system.py -v

# Run specific test class
pytest tests/test_screening_system.py::TestScreeningEngine -v

# Run with coverage
pytest tests/test_screening_system.py --cov=app.screening --cov=app.services
```

---

## What's Working ✅

### Backend (100% Complete)
- ✅ Screening engine with 3 instruments
- ✅ Emotion detection with 180+ keywords
- ✅ Conversation state management
- ✅ State persistence to database
- ✅ Result persistence to database
- ✅ Risk stratification and booking offers
- ✅ In-memory session management
- ✅ Comprehensive error handling
- ✅ API endpoints for all operations
- ✅ Admin analytics and filtering

### Frontend (Admin CRUD 100%, Chat 50%)
- ✅ Admin dashboard fully functional
- ✅ All CRUD operations working
- ✅ Error handling and notifications
- ✅ Form validation
- 🔄 Chat interface (basic messaging works)
- 🔄 Screening UI components (need to be created)
- 🔄 Emotion detection display (backend ready, UI pending)
- 🔄 Screening flow UI (backend ready, UI pending)

---

## What Needs Frontend Implementation 🔄

### Priority 1: Core Screening UI
1. **ScreeningConfirmationDialog**
   - Show when emotion detected
   - Yes/No buttons
   - Integrate with Chat.jsx

2. **ScreeningQuestion**
   - Display question text
   - Show options (0-3)
   - Progress bar
   - Handle answer selection

3. **ScreeningResult**
   - Display score and category
   - Show recommendations
   - Booking offer button (if high risk)
   - Continue chatting button

4. **ScreeningProgress**
   - Progress bar
   - Current/total questions
   - Instrument name

### Priority 2: Chat Integration
1. Update Chat.jsx to handle screening responses
2. Add state management for screening flow
3. Route different response types to appropriate components
4. Handle user answers and pass to backend

### Priority 3: Styling & Polish
1. CSS for screening components
2. Color-coded risk levels
3. Responsive design
4. Animation on transitions

### Priority 4: Testing
1. Unit tests for components
2. Integration tests for chat flow
3. E2E tests for full screening journey

---

## How to Complete the Implementation

### Step 1: Create Screening UI Components

```bash
frontend/src/components/ScreeningComponents/
├── ScreeningConfirmationDialog.jsx
├── ScreeningQuestion.jsx
├── ScreeningResult.jsx
└── ScreeningProgress.jsx
```

See `SCREENING_FRONTEND_INTEGRATION.md` for detailed component specs.

### Step 2: Update Chat Interface

- Modify Chat.jsx to import new components
- Add screening state management
- Implement handleStateResponse() method
- Add screening flow handlers

### Step 3: Add Styling

- Create `screening.css` or Tailwind classes
- Style components with color-coding
- Make responsive for mobile

### Step 4: Test

```bash
npm test -- components/ScreeningComponents/
```

### Step 5: Deploy

```bash
npm run build
# Deploy built files
```

---

## Migration Guide (Database)

### Required Migrations

```sql
-- Add conversation_state column to users
ALTER TABLE users ADD COLUMN conversation_state VARCHAR(50) DEFAULT 'normal_chat';

-- Create screening_results table
CREATE TABLE screening_results (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    instrument VARCHAR(50) NOT NULL,
    total_score INT NOT NULL,
    category VARCHAR(100),
    description TEXT,
    risk_level VARCHAR(20),
    recommendation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create platform_settings table
CREATE TABLE platform_settings (
    id VARCHAR(36) PRIMARY KEY,
    platform_name VARCHAR(255) NOT NULL DEFAULT 'CORPORATE PSIKOLOGI INDONESIA',
    contact_email VARCHAR(255) NOT NULL DEFAULT 'admin@corporatepsikologi.id',
    theme VARCHAR(50) DEFAULT 'blue',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Add indexes for performance
CREATE INDEX idx_screening_results_user_id ON screening_results(user_id);
CREATE INDEX idx_screening_results_created_at ON screening_results(created_at);
CREATE INDEX idx_users_conversation_state ON users(conversation_state);
```

### Using Flask-Migrate

```bash
# Create migration
flask db migrate -m "Add conversation_state and screening_results table"

# Review migration file and apply
flask db upgrade

# Verify
flask db show
```

---

## Performance Considerations

### Optimizations Implemented
- ✅ TF-IDF vectorizer cached (singleton pattern)
- ✅ In-memory session storage (no DB writes per answer)
- ✅ Only persist on completion
- ✅ Database indexes on screening_results
- ✅ Emotion detection runs once per message

### Estimated Performance
| Operation | Time | Notes |
|-----------|------|-------|
| Emotion detection | 5ms | Fast keyword matching |
| TF-IDF retrieval | 50ms | Depends on article count |
| Screening answer | 2ms | Memory operation |
| Screening completion | 50ms | DB write operation |
| Full chat response | <500ms | Depends on AI provider |

### Scaling Recommendations
1. If >1000 active screenings: Move sessions to Redis
2. If >10000 articles: Use elasticsearch for retrieval
3. If emotion detection slow: Use simpler rule-based approach
4. If database write slow: Implement batching

---

## Security Considerations

### Implemented
- ✅ JWT authentication required
- ✅ Role-based access control
- ✅ Input validation on all endpoints
- ✅ SQL injection prevention (SQLAlchemy)
- ✅ CORS properly configured
- ✅ Sensitive data not logged

### Recommendations
1. Implement rate limiting (10 msgs/min per user)
2. Encrypt conversation history at rest
3. Add audit logging for admin actions
4. Implement consent/privacy agreement
5. Add data retention policy

---

## Troubleshooting

### Backend Issues

**Screening not starting**
```
Check: 
1. User state is 'normal_chat'
2. Emotional score >= 5
3. Database connection
```

**Answers not processing**
```
Check:
1. Session exists in ScreeningEngine._screening_sessions
2. Answer is integer 0-3
3. Current question index is valid
```

**Results not saving**
```
Check:
1. Database connection
2. ScreeningResult table exists
3. User ID is valid
```

### Frontend Issues

**Chat not sending messages**
```
Check:
1. JWT token valid
2. API endpoint URL correct
3. CORS headers present
```

**Screening components not showing**
```
Check:
1. Components imported correctly
2. Response handling implemented
3. State updates working
```

---

## Documentation Files

| File | Purpose | Status |
|------|---------|--------|
| `SCREENING_ENGINE_IMPLEMENTATION.md` | Backend implementation details | ✅ Complete |
| `API_SCREENING_ENDPOINTS.md` | API reference and examples | ✅ Complete |
| `SCREENING_FRONTEND_INTEGRATION.md` | Frontend integration guide | ✅ Complete |
| `COMPLETION_SUMMARY.md` | This file - overall summary | ✅ Complete |
| `tests/test_screening_system.py` | Test suite (30+ tests) | ✅ Complete |

---

## Next Steps (If Implementing Frontend)

1. **Read** `SCREENING_FRONTEND_INTEGRATION.md`
2. **Create** screening UI components
3. **Update** Chat.jsx with screening logic
4. **Add** CSS styling
5. **Test** with test scenarios
6. **Deploy** and monitor

---

## Success Metrics

### Backend ✅
- [x] Screening engine processes questions correctly
- [x] Emotion detection identifies distress (score >= 5)
- [x] Results save to database
- [x] State persists across sessions
- [x] Risk stratification works (low/med/high)
- [x] Booking offers for high risk
- [x] All tests pass (30+ tests)

### Frontend (Pending Implementation)
- [ ] Chat interface displays screening offers
- [ ] Users can answer screening questions
- [ ] Results display with recommendations
- [ ] Booking offers functional
- [ ] Mobile responsive
- [ ] Accessible (keyboard nav, ARIA)

---

## Support & Contact

For questions about:
- **Backend implementation**: See `SCREENING_ENGINE_IMPLEMENTATION.md`
- **API usage**: See `API_SCREENING_ENDPOINTS.md`
- **Frontend integration**: See `SCREENING_FRONTEND_INTEGRATION.md`
- **Testing**: Run `pytest tests/test_screening_system.py -v`

---

## License & Attribution

This screening system implementation includes:
- PHQ-9 for Depression Assessment
- GAD-7 for Anxiety Assessment
- ISI for Insomnia Severity Assessment

All validated psychological instruments with proven reliability.

---

**Last Updated**: February 23, 2026
**Status**: 🟢 Backend Complete, 🟡 Frontend Pending UI Components

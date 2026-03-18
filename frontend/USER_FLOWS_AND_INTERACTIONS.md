# User Flows & Interaction Specifications

## Complete User Journey Maps

### Journey 1: New User Registration to First Chat

```
START: Landing Page
  │
  ├─→ User clicks "Mulai Gratis"
  │
  ▼
  Registration Page (/register)
  │
  ├─ Email input
  ├─ Password input (with strength meter)
  ├─ Full Name input
  ├─ Phone (optional)
  ├─ Terms checkbox
  │
  ├─→ User clicks "Daftar"
  │   → Validation check
  │   → Success: Account created
  │   → Error: Show error message
  │
  ▼
  Email Verification
  │
  ├─→ Check email for verification link
  │   → Click link / Enter code
  │   → Email verified
  │
  ▼
  Welcome Flow (/dashboard)
  │
  ├─ Welcome message with name
  ├─ 4-card menu grid shown
  ├─ System automatically suggests: "Mulai Chat"
  │
  ├─→ User clicks "Chat Konsultasi Awal"
  │
  ▼
  Chat Page (/chat)
  │
  ├─ Bot greeting message shown
  ├─ User can start typing
  ├─ Conversation flows normally (normal_chat state)
  │
  ├─→ After 2-3 exchanges, bot detects need for screening
  │
  ▼
  Screening Offer (offering_screening state)
  │
  ├─ Bot message: "Apakah Anda ingin melakukan screening?"
  ├─ Two action buttons appear:
  │  ├─ [Green] "Ya, Saya Mau"
  │  └─ [Red] "Tidak, Terima Kasih"
  │
  ├─→ User clicks "Ya, Saya Mau"
  │   → State changes to screening_in_progress
  │   → Auto-redirect to /screening after 1 second
  │   → Chat message: "Baik! Mari kita mulai..."
  │
  ▼
  Screening Session (/screening)
  │
  ├─ Progress bar shown (0/20)
  ├─ Screening questions from database
  ├─ Each question with 5 options (radio buttons)
  ├─ User answers all 20 questions
  │
  ├─→ User clicks "Selesai"
  │   → Calculate score
  │   → Determine category (Ringan/Sedang/Tinggi)
  │
  ▼
  Screening Results Page
  │
  ├─ Total score displayed
  ├─ Category card with color coding
  ├─ Educational insight about result
  ├─ CTA buttons:
  │  ├─ [Blue] "Book Konsultasi"
  │  ├─ [Gray] "Kembali ke Chat"
  │  └─ [Gray] "Simpan sebagai PDF"
  │
  ├─→ User clicks "Book Konsultasi"
  │
  ▼
  Booking Page (/booking) - STEP 1: Service Selection
  │
  ├─ Shows available services with:
  │  ├─ Service name
  │  ├─ Duration
  │  ├─ Price
  │  └─ Select button
  │
  ├─→ User selects service → Next
  │
  ▼
  Booking Page - STEP 2: Psychologist & Schedule
  │
  ├─ Psychologist cards:
  │  ├─ Photo, name, specialties
  │  ├─ Experience, ratings
  │  └─ Select button
  │
  ├─ Calendar widget:
  │  ├─ Available dates shown
  │  ├─ Available times for selected date
  │
  ├─→ User selects → Next
  │
  ▼
  Booking Page - STEP 3: Confirmation & Payment
  │
  ├─ Summary card showing:
  │  ├─ Service name & duration
  │  ├─ Psychologist name
  │  ├─ Date & time
  │  ├─ Total price
  │
  ├─ Payment method selection
  │
  ├─→ User confirms & makes payment
  │   → Process payment
  │   → Success: Booking confirmation
  │   → Error: Show payment error
  │
  ▼
  Booking Confirmation
  │
  ├─ Confirmation number generated
  ├─ Email sent to user
  ├─ Calendar reminder set
  ├─ CTA: "Kembali ke Dashboard"
  │
  ├─→ User clicks button or sidebar "Dashboard"
  │
  ▼
  Dashboard (/dashboard)
  │
  ├─ Booking appears in "Riwayat Booking" tab
  ├─ Status: "Confirmed/Paid"
  ├─ User can reschedule or cancel
  │
  ▼
  END: User ready for consultation

```

### Journey 2: Existing User - Dashboard to Chat

```
START: User logs in
  │
  ├─→ Credentials validated
  │   → JWT token issued
  │   → Redirect to /dashboard
  │
  ▼
  Dashboard (/dashboard)
  │
  ├─ Fetch data in parallel:
  │  ├─ GET /screening/results → Display badge count
  │  └─ GET /bookings/my → Display badge count
  │
  ├─ Display 4 menu cards:
  │  ├─ Chat Konsultasi Awal
  │  ├─ Hasil Screening (with badge)
  │  ├─ Booking Psikolog
  │  └─ Riwayat Booking (with badge)
  │
  ├─→ Option 1: User clicks "Chat Konsultasi"
  │   → Navigates to /chat
  │   → Fetch chat history
  │   → Load last 10 messages
  │   → Retrieve user's current conversation_state from DB
  │   → Show appropriate UI based on state
  │
  ├─→ Option 2: User clicks "Hasil Screening"
  │   → Tab switches to Screening Results
  │   → Display list of past screenings
  │   → Show score, date, category for each
  │   → User can click to view full report
  │
  ├─→ Option 3: User clicks "Booking Psikolog"
  │   → Navigate to /booking
  │   → Start booking flow
  │
  ├─→ Option 4: User clicks "Riwayat Booking"
  │   → Tab switches to Booking History
  │   → Display list of past bookings
  │   → Show status badges (Paid/Pending/Cancelled)
  │   → Allow reschedule/cancel actions
  │
  ▼
  Chat Page Flow
  │
  ├─ Check conversation_state from DB
  │
  ├─ IF state == "normal_chat":
  │  ├─ Show text input + send button
  │  ├─ User types and sends message
  │  ├─ API: POST /chat { message }
  │  ├─ Backend processes through layers:
  │  │  ├─ LAYER 0: Check state (normal_chat, so continue)
  │  │  ├─ LAYER 1: Safety check
  │  │  ├─ LAYER 2: FAQ check
  │  │  ├─ LAYER 3: KB retrieval
  │  │  ├─ LAYER 4-5: RAG + AI fallback
  │  │
  │  ├─ Response returned with:
  │  │  ├─ message: string
  │  │  ├─ state: current state
  │  │  ├─ action: possible action
  │  │
  │  ├─ If response.action == "offer_screening":
  │  │  └─ State changes to "offering_screening"
  │  │  └─ UI updates to show screening offer buttons
  │
  ├─ ELSE IF state == "offering_screening":
  │  ├─ Hide text input
  │  ├─ Show screening offer message
  │  ├─ Display 2 action buttons:
  │  │  ├─ [Green] "Ya, Saya Mau"
  │  │  └─ [Red] "Tidak, Terima Kasih"
  │  │
  │  ├─ User clicks "Ya, Saya Mau"
  │  │  ├─ Frontend sends: POST /chat { message: "Ya, saya mau" }
  │  │  ├─ Backend:
  │  │  │  ├─ ConversationStateService.handle_offering_screening_state()
  │  │  │  ├─ Detects "ya" keyword
  │  │  │  ├─ Sets state to "screening_in_progress"
  │  │  │  ├─ Returns action: "redirect_to_screening"
  │  │  │
  │  │  ├─ Frontend receives response
  │  │  ├─ Shows confirmation message
  │  │  ├─ Waits 1 second
  │  │  ├─ Auto-redirects to /screening
  │  │
  │  ├─ User clicks "Tidak, Terima Kasih"
  │  │  ├─ Frontend sends: POST /chat { message: "Tidak, terima kasih" }
  │  │  ├─ Backend:
  │  │  │  ├─ Detects "tidak" keyword
  │  │  │  ├─ Sets state back to "normal_chat"
  │  │  │  ├─ Returns supportive message
  │  │  │
  │  │  ├─ Frontend shows response
  │  │  ├─ UI returns to normal chat mode
  │  │  ├─ Text input re-enabled
  │
  ├─ ELSE IF state == "screening_in_progress":
  │  ├─ Hide text input (gray out)
  │  ├─ Show message: "Anda sedang melakukan screening"
  │  ├─ Show button: [Orange] "Buka Screening"
  │  ├─ User clicks button → navigate to /screening
  │  ├─ If user has completed screening:
  │  │  └─ Automatically reset state to "normal_chat"
  │  │  └─ User can resume chat
  │
  ▼
  END: Chat interaction complete

```

### Journey 3: Screening Flow Details

```
START: User enters /screening
  │
  ├─ Frontend checks:
  │  ├─ Is user authenticated?
  │  ├─ Is conversation_state == "screening_in_progress"?
  │
  ├─ Backend: GET /screening/start
  │  ├─ Fetch 20 questions from database
  │  ├─ Randomize order or follow sequence
  │  ├─ Return questions with scoring rules
  │
  ▼
  Question Display (Q1/20)
  │
  ├─ Show:
  │  ├─ Progress bar: ██░░░░░░░░░░░░░░░░ 5%
  │  ├─ Question number: "1 / 20"
  │  ├─ Category badge: "Mood & Feelings"
  │  ├─ Question text (clear, simple language)
  │  ├─ 5 radio button options with scores
  │
  ├─→ User selects option
  │   → Button becomes checked (visual feedback)
  │   → Score recorded locally
  │
  ├─→ User clicks "Next"
  │   → Store answer in local state
  │   → Move to Q2
  │
  ▼
  Questions Q2-Q20
  │
  ├─ Same pattern for each question
  ├─ User can navigate:
  │  ├─ [Previous] button to go back
  │  ├─ [Next] button to go forward
  │  ├─ Progress bar updates with each step
  │
  ├─→ At Q20, show:
  │   ├─ [Previous] [Finish] (instead of Next)
  │
  ├─→ User clicks "Finish" at Q20
  │
  ▼
  Screening Completion
  │
  ├─ Frontend: Calculate total score
  │  ├─ Sum all 20 question scores
  │  ├─ Result: 0-100 scale
  │
  ├─ Frontend: POST /screening/submit
  │  ├─ Payload:
  │  │  ├─ user_id
  │  │  ├─ screening_type (e.g., "depression")
  │  │  ├─ answers: [{ question_id, selected_option, score }]
  │  │  ├─ total_score
  │
  ├─ Backend: Process response
  │  ├─ Validate answers
  │  ├─ Calculate category:
  │  │  ├─ If score 0-25: Ringan
  │  │  ├─ If score 26-50: Sedang
  │  │  ├─ If score 51-75: Tinggi
  │  │  ├─ If score 76-100: Sangat Tinggi
  │  │
  │  ├─ Store in screening_results table:
  │  │  ├─ user_id
  │  │  ├─ screening_type
  │  │  ├─ total_score
  │  │  ├─ category
  │  │  ├─ created_at
  │  │
  │  ├─ Update user conversation_state:
  │  │  └─ Set back to "normal_chat"
  │  │
  │  ├─ Return response:
  │  │  ├─ success: true
  │  │  ├─ score: 62
  │  │  ├─ category: "sedang"
  │  │  ├─ insight: "Hasil screening Anda menunjukkan..."
  │
  ▼
  Results Page Display
  │
  ├─ Show:
  │  ├─ ✓ Screening Selesai! (success indicator)
  │  ├─ Progress bar: 100%
  │  ├─ Total Score: 62 / 100
  │  ├─ Progress bar: ████████░░░░░░░░░░░░ 62%
  │
  ├─ Category Card:
  │  ├─ Background: Yellow/Orange (for Sedang)
  │  ├─ Title: "Depresi Sedang"
  │  ├─ Insight paragraph: Educational explanation
  │  ├─ Recommendation section
  │
  ├─ Action Buttons:
  │  ├─ [Blue] "Book Konsultasi" → Navigate to /booking
  │  ├─ [Gray] "Kembali ke Chat" → Navigate to /chat
  │  ├─ [Gray] "Simpan sebagai PDF" → Download report
  │
  ├─→ User clicks one of the buttons
  │
  ▼
  END: Result stored, user can proceed with booking or chat

```

---

## Conversation State Machine

```
┌──────────────────────────────────────────────────────┐
│              CONVERSATION STATE MACHINE              │
├──────────────────────────────────────────────────────┤
│                                                      │
│    State 1: NORMAL_CHAT                            │
│    ────────────────────                            │
│    • User can type freely                          │
│    • Text input enabled                            │
│    • All chat layers active (LAYER 0-5)           │
│    • Bot may suggest screening after 2-3 msgs     │
│    • Transitions: → offering_screening            │
│                                                      │
│         [detects need for screening]                │
│                    ↓                                │
│    State 2: OFFERING_SCREENING                     │
│    ──────────────────────────                      │
│    • Chat input disabled (grayed out)              │
│    • Action buttons shown:                         │
│      - [Green] "Ya, Saya Mau" → screening_progress│
│      - [Red] "Tidak, Terima Kasih" → normal_chat  │
│    • LAYER 0 intercepts message                    │
│    • Detects yes/no keywords                       │
│    • Transitions: → screening_in_progress OR       │
│                  → normal_chat                     │
│                                                      │
│    [User accepts screening]      [User declines]   │
│              ↓                            ↓        │
│    State 3: SCREENING_IN_PROGRESS    → normal_chat│
│    ────────────────────────────────                │
│    • Chat input hidden                            │
│    • Message: "Anda sedang screening"             │
│    • [Orange] "Buka Screening" button shown       │
│    • LAYER 0 intercepts any message               │
│    • Returns redirect action                      │
│    • User directed to /screening                  │
│    • Transitions: ← normal_chat (when complete)   │
│              ↓                                      │
│    [Screening completed]                          │
│              ↓                                      │
│              → normal_chat [State resets]         │
│                                                      │
│  DB Column: users.conversation_state              │
│  Values: 'normal_chat' | 'offering_screening' |   │
│          'screening_in_progress'                  │
│  Default: 'normal_chat'                           │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## Backend Processing Layers

```
┌─────────────────────────────────────────────────────┐
│           CHATBOT SERVICE PROCESSING LAYERS         │
├─────────────────────────────────────────────────────┤
│                                                     │
│  INPUT: message from user                          │
│           ↓                                        │
│  LAYER 0: Conversation State Checking             │
│  ═══════════════════════════════════════           │
│  • Get user.conversation_state from DB           │
│                                                     │
│  IF state == 'offering_screening':                │
│    └─ Check if message contains yes/no keyword   │
│       ├─ If YES keyword detected:                │
│       │  └─ Set state to 'screening_in_progress'│
│       │  └─ Return action: 'redirect_to_screening'
│       │                                           │
│       ├─ If NO keyword detected:                 │
│       │  └─ Set state back to 'normal_chat'     │
│       │  └─ Return supportive message           │
│       │                                           │
│       └─ If neither: Return unclear message      │
│                                                     │
│  IF state == 'screening_in_progress':            │
│    └─ Block chat processing                      │
│    └─ Return: redirect_to_screening message      │
│                                                     │
│  IF state == 'normal_chat':                       │
│    └─ Continue to Layer 1                        │
│           ↓                                        │
│  LAYER 1: Safety Check (Crisis Detection)        │
│  ═══════════════════════════════════════           │
│  • Check for crisis keywords (suicide, etc)      │
│  • If critical: Return emergency response        │
│    └─ Include crisis hotline numbers            │
│    └─ Suggest immediate professional help       │
│  • Otherwise: Continue to Layer 2                │
│           ↓                                        │
│  LAYER 2: FAQ Check (Rule-based)                 │
│  ═══════════════════════════════════════           │
│  • Search message against FAQ knowledge base    │
│  • If match found:                               │
│    └─ Return verified FAQ response               │
│    └─ Include relevant links                     │
│  • If no match: Continue to Layer 3              │
│           ↓                                        │
│  LAYER 3: Knowledge Base Retrieval                │
│  ═══════════════════════════════════════           │
│  • Vector search in KB articles                  │
│  • Calculate similarity score                    │
│  • IF score >= 0.75:                             │
│    └─ Return KB response                         │
│  • IF score < 0.75: Continue to Layer 4          │
│           ↓                                        │
│  LAYER 4: Article Retrieval (RAG)                │
│  ═══════════════════════════════════════           │
│  • Search articles for relevant content          │
│  • Retrieve top-N articles if found              │
│  • Pass articles as context to Layer 5           │
│           ↓                                        │
│  LAYER 5: AI Fallback                            │
│  ═══════════════════════════════════════           │
│  • If articles found: Use as context             │
│  • Generate empathetic response                  │
│  • May suggest screening if appropriate          │
│  • Include source attributions                   │
│                                                     │
│  OUTPUT: response object                          │
│  {                                                │
│    message: string,                             │
│    state: 'normal_chat' | 'offering_screening' │
│            | 'screening_in_progress',          │
│    action?: 'redirect_to_screening' | null,    │
│    source: 'state' | 'safety' | 'faq' | 'kb'  │
│             | 'articles' | 'ai'                │
│  }                                                │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Key Interaction Triggers

### Trigger 1: Offering Screening (Backend)

```
Condition: User expresses emotional distress in chat
Detection: Keywords like "sedih", "cemas", "stress", etc.

Logic in SafetyService or ChatbotService:
  IF message.lower() contains keywords:
    → ConversationStateService.set_user_state('offering_screening')
    → Return response with action: 'offer_screening'

Frontend receives:
  {
    message: "Saya mendengarkan... Screening bisa membantu Anda",
    state: "offering_screening",
    action: "offer_screening"
  }

Frontend behavior:
  • Shows screening offer message
  • Hides text input
  • Displays [Green] [Red] buttons
  • Sets pendingAction state to 'screening_offer'
```

### Trigger 2: Screening Answer Detection (Backend)

```
Condition: User in offering_screening state, sends message

Backend: ConversationStateService.handle_offering_screening_state()

YES Keywords: ['ya', 'yes', 'iya', 'baik', 'ok', 'oke', 'boleh', 'setuju']
NO Keywords: ['tidak', 'no', 'nope', 'nggak', 'tidak mau', 'skip']

If YES detected:
  {
    state: 'screening_in_progress',
    message: 'Baik! Mari kita mulai screening...',
    action: 'redirect_to_screening'
  }

If NO detected:
  {
    state: 'normal_chat',
    message: 'Tidak apa-apa! Screening tersedia kapan saja...',
    action: 'resume_normal_chat'
  }

Frontend behavior:
  IF action == 'redirect_to_screening':
    • Show confirmation message
    • Wait 1 second
    • Navigate to /screening
    • conversationState updates to 'screening_in_progress'
```

### Trigger 3: Screening Completion (Frontend)

```
User finishes all 20 screening questions

Frontend:
  1. Calculate total score
  2. Determine category (Ringan/Sedang/Tinggi)
  3. POST /screening/submit with answers

Backend:
  1. Validate all 20 questions answered
  2. Store in database
  3. Set user.conversation_state back to 'normal_chat'
  4. Return results with category

Frontend:
  1. Receive response
  2. Display results page with score, category, insight
  3. Offer action buttons:
     - Book consultation
     - Back to chat
     - Save as PDF

Result persists in Dashboard:
  • "Hasil Screening" tab shows new result
  • Badge count increments
  • User can view result anytime
```

---

## Error Handling Flows

### Scenario 1: Chat API Failure

```
User sends message → No response after 5 seconds

Frontend:
  1. Show error state in UI
  2. Display error message: "Koneksi gagal, mohon coba lagi"
  3. Enable retry button: [Coba Lagi]
  4. Log error to console (dev)

User clicks retry:
  1. Resend message
  2. API succeeds: Normal flow
  3. API fails again: Show persistent error with contact support

Options:
  • [Coba Lagi]
  • [Hubungi Support]
```

### Scenario 2: Screening Submission Failure

```
User completes screening, clicks "Selesai"

Backend validation fails:
  └─ One or more questions not answered correctly

Response:
  {
    success: false,
    error: "Pertanyaan 5 dan 12 belum dijawab",
    incomplete_questions: [5, 12]
  }

Frontend:
  1. Show error card with message
  2. Auto-scroll to first incomplete question
  3. Highlight incomplete questions (red border)
  4. Disable "Selesai" button until all answered

User completes answers:
  1. Error message disappears
  2. "Selesai" button enabled
  3. User can resubmit
```

### Scenario 3: Payment Processing Timeout

```
User submits booking payment form

After 10 seconds: No response

Frontend:
  1. Show loading state (spinner)
  2. After 10 seconds: Show timeout message
  3. Message: "Transaksi memproses. Ini mungkin membutuhkan beberapa menit."
  4. Options:
     • [Tunggu & Refresh]
     • [Cek Status Booking]
     • [Hubungi Support]

Backend (async):
  • Continue processing payment
  • Send confirmation email when complete
  • If failed: Send notification to retry
```

---

## Accessibility Interaction Flows

### Keyboard Navigation

```
Tab Order on Chat Page:
1. Navigation (Home, Dashboard, Chat, etc.)
2. Chat message area (arrow up/down to navigate messages)
3. Text input field
4. Send button

Users can:
  • Press Tab to move between focusable elements
  • Press Shift+Tab to go backward
  • Press Enter to submit (on input field)
  • Press Space to click buttons
  • Use Arrow keys for message navigation

Screen Reader Announcements:
  • New message appears: "New message from AI assistant"
  • State change: "Screening offer mode activated"
  • Error: "Error: Please fill in all required fields"
```

### Motor Accessibility

```
Button Sizes:
  • Minimum: 44px × 44px (touch targets)
  • Spacing between buttons: 8px minimum
  • Hover/active states: Clear visual feedback

For users with tremor:
  • No accidental activation of destructive actions
  • Confirmation required for cancel/delete actions
  • Undo option where possible
  
Forms:
  • Clear focus indicators (blue outline)
  • Form fields can be filled via voice input
  • Autofill supported for known fields
```

---

## Performance Metrics & Optimization

### Loading States Strategy

```
Page Load Timeline:
  0ms   → User navigates to page
  50ms  → Show skeleton loaders
  200ms → Start loading assets
  500ms → Partial content appears
  1000ms → Full page loaded
  1500ms → Animations complete

Chat Message Response:
  0ms   → User clicks Send
  100ms → Button visual feedback (scale)
  200ms → Typing indicator appears
  500ms → "Memproses..." message
  2000ms → Bot response appears with animation
  2300ms → Message fully animated in
```

### Caching Strategy

```
Dashboard data:
  • Fetch /screening/results → Cache 5 minutes
  • Fetch /bookings/my → Cache 5 minutes
  • On user action: Invalidate cache

Chat history:
  • Cache last 50 messages in memory
  • Clear on logout
  • Sync with server on reconnect

User profile:
  • Cache 30 minutes
  • Invalidate on profile update
  • Update on login
```

---

## Summary Table: Key Interactions

| Action | Trigger | Result | Next Step |
|--------|---------|--------|-----------|
| Send chat message | User presses Enter | Message sent, loading state | Bot responds |
| Bot suggests screening | Chat AI detects need | State → offering_screening | Show offer buttons |
| User accepts screening | Clicks "Ya, Saya Mau" | State → screening_in_progress | Auto-redirect to /screening |
| User declines screening | Clicks "Tidak, Terima Kasih" | State → normal_chat | Resume normal chat |
| Screening question answered | User selects option | Progress bar updates | Next question or submit |
| Screening submitted | User clicks "Selesai" | Score calculated, stored | Show results |
| Booking initiated | User clicks "Book" | Navigate to /booking | Step 1 of 3 |
| Payment confirmed | User confirms payment | Booking stored | Show confirmation |
| Navigate to Dashboard | Click sidebar or button | Load data parallel | Display menu grid |

---

This comprehensive interaction guide ensures consistency across all user flows and provides clear specifications for developers and designers to follow.

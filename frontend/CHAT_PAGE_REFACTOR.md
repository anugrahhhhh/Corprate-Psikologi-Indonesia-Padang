# ChatPage Refactor - Conversation State Support

## Overview
The Chat page has been refactored to support conversation states from the backend. The UI now adapts dynamically based on the current conversation state, providing different input methods and messages for each state.

## Changes Made

### 1. **State Management**
```javascript
const [conversationState, setConversationState] = useState('normal_chat');
const [pendingAction, setPendingAction] = useState(null);
```

- `conversationState`: Tracks current conversation state from backend ('normal_chat', 'offering_screening', 'screening_in_progress')
- `pendingAction`: Tracks pending UI actions ('screening_offer', 'redirect_to_screening')

### 2. **Updated Message Handling**
```javascript
const handleSend = async (e) => {
  // Extract state and action from backend response
  const newState = response?.state || conversationState;
  const action = response?.action;
  
  setConversationState(newState);
  setMessages(prev => [...prev, { role: 'bot', text: botText, state: newState, action }]);
  
  // Handle pending actions
  if (action === 'redirect_to_screening') {
    setPendingAction({ type: 'redirect_to_screening' });
  } else if (newState === 'offering_screening') {
    setPendingAction({ type: 'screening_offer' });
  }
};
```

### 3. **New Function: Screening Response Handler**
```javascript
const handleScreeningResponse = async (response) => {
  // Sends "Ya, saya mau." or "Tidak, terima kasih." to backend
  // Updates state based on backend response
  // Redirects to screening if needed
};
```

### 4. **Dynamic UI Rendering**

#### A. Screening Offer State
```jsx
{pendingAction?.type === 'screening_offer' && (
  <div className="p-10 bg-gradient-to-r from-sky-50 to-blue-50...">
    <button onClick={() => handleScreeningResponse('yes')}>
      Ya, Saya Mau
    </button>
    <button onClick={() => handleScreeningResponse('no')}>
      Tidak, Terima Kasih
    </button>
  </div>
)}
```

**Behavior:**
- Shows "Ya, Saya Mau" button (green) and "Tidak, Terima Kasih" button (red)
- Clicking either button sends response to backend
- Input field is hidden
- Waits for backend response to determine next state

#### B. Screening In Progress State
```jsx
{conversationState === 'screening_in_progress' && (
  <div className="p-10 bg-gradient-to-r from-yellow-50 to-orange-50...">
    <p>Screening Sedang Berjalan</p>
    <button onClick={() => navigate('/screening')}>
      Buka Screening
    </button>
  </div>
)}
```

**Behavior:**
- Shows informational message
- Displays "Buka Screening" button to navigate to screening page
- Free-text input is disabled/hidden
- User must complete screening module

#### C. Normal Chat State (Default)
```jsx
{conversationState === 'normal_chat' && (
  <form onSubmit={handleSend} className="...">
    <input type="text" placeholder="Bagikan pikiran Anda..." />
    <button type="submit"><Send /></button>
  </form>
)}
```

**Behavior:**
- Traditional text input for free-form messaging
- User can type and send messages normally
- All backend processing layers (Safety, FAQ, KB, Articles, AI) are used
- Chatbot can offer screening if appropriate

## Response Format from Backend

### Normal Chat Response
```json
{
  "source": "ai",
  "confidence_score": 0.8,
  "message": "Jawaban dari chatbot...",
  "state": "normal_chat"
}
```

### Screening Offer Response
```json
{
  "source": "chatbot",
  "confidence_score": 0.8,
  "message": "Berdasarkan yang Anda ceritakan, screening bisa membantu...",
  "state": "offering_screening",
  "action": "offer_screening"
}
```

### Screening Response (User Said Yes)
```json
{
  "source": "state",
  "state": "screening_in_progress",
  "message": "Baik! Ayo kita mulai screening...",
  "action": "redirect_to_screening"
}
```

### Screening Response (User Said No)
```json
{
  "source": "state",
  "state": "normal_chat",
  "message": "Tidak apa-apa! Anda bisa melakukan screening kapan saja...",
  "action": "resume_normal_chat"
}
```

## State Transitions

```
┌─────────────────┐
│  normal_chat    │ (default state)
│ (free text input) │
└────────┬────────┘
         │
         │ (chatbot offers screening)
         ↓
┌──────────────────────┐
│ offering_screening   │
│ (show Yes/No buttons)│
└────────┬─────────────┘
         │
    ┌────┴────┐
    ↓         ↓
   YES       NO
    │         │
    ↓         ↓
┌──────────┐ ┌──────────────┐
│screening │ │ normal_chat  │
│in_progress│ │(free text ok)│
└──────────┘ └──────────────┘
    │
    │ (screening completed)
    ↓
┌─────────────────┐
│  normal_chat    │
│ (free text input) │
└─────────────────┘
```

## Global Layout & Routing

✅ **No changes to:**
- Page layout structure (header, sidebar, main)
- Global routing (paths unchanged)
- Navbar and Sidebar components
- Other pages and routes

✅ **Only modified:**
- Chat input area dynamically
- Message handling in Chat.jsx
- Response extraction logic

## Styling

- **Screening Offer Buttons**: Green "Yes" and Red "No" buttons with icons
- **Screening In Progress**: Yellow-orange background info message with "Buka Screening" button
- **Normal Chat**: White background with traditional input field
- All styled with existing Tailwind classes, maintaining design consistency

## New Icons Imported
```javascript
import { Check, X } from 'lucide-react';
```

- `Check`: Used for "Yes" button
- `X`: Used for "No" button

## Navigation

Added `useNavigate` hook to handle navigation:
- `/screening`: Navigate to screening page
- Automatic redirect after user accepts screening (1 second delay)

## Testing

### Test Scenario 1: Normal Chat
1. User sends message
2. Backend returns `state: "normal_chat"`
3. Chat input remains visible and active
4. Normal conversation continues

### Test Scenario 2: Screening Offer
1. User sends message
2. Backend returns `state: "offering_screening"`, `action: "offer_screening"`
3. Yes/No buttons appear
4. Chat input is hidden
5. User clicks "Ya"
6. Message "Ya, saya mau." is added to chat
7. Backend returns `state: "screening_in_progress"`, `action: "redirect_to_screening"`
8. Auto-redirect to screening page

### Test Scenario 3: User Declines Screening
1. From "offering_screening" state
2. User clicks "Tidak"
3. Message "Tidak, terima kasih." is added
4. Backend returns `state: "normal_chat"`
5. Chat input reappears
6. Conversation resumes

### Test Scenario 4: Screening In Progress
1. If user somehow enters screening_in_progress state
2. Chat input is replaced with info message and "Buka Screening" button
3. User can navigate directly to screening page

## Backward Compatibility

✅ Works with both old and new response formats
✅ Falls back to `normal_chat` if state is not provided
✅ Handles string responses and object responses
✅ No breaking changes to API contract

## Known Limitations

- Screening completion must be handled by Screening page module
- Screening page must call backend to reset state to `normal_chat`
- Button clicks are immediate (no confirmation dialogs)
- Navigation happens after 1 second delay (allows animation)

## Future Enhancements

1. **Animated Transitions**: Add smooth transitions between states
2. **Loading Indicators**: Show different loading states for each input type
3. **Undo/Redo**: Allow users to change responses before submission
4. **Custom Screening Questions**: Support dynamic question rendering in chat
5. **State Persistence**: Remember state if page is refreshed
6. **Analytics**: Track state transitions for user behavior analysis

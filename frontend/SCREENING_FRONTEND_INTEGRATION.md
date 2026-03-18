# Screening System Frontend Integration Guide

## Overview

Complete guide untuk integrate screening engine into frontend chat interface. Includes UI components, state management, and event handling.

## Architecture

### Chat State Management

```
User sends message
    ↓
ChatMessage component
    ↓
Send to API: POST /api/chat/send
    ↓
Backend processes:
- Conversation state
- Emotion detection
- Screening flow
- KB/Article retrieval
- AI fallback
    ↓
Response with: { source, state, message, action, ... }
    ↓
Frontend renders based on response type:
├─ source: 'ai' → AI response
├─ source: 'state' → State action
│  ├─ action: 'offer_screening' → Show confirmation dialog
│  ├─ action: 'error' → Show error message
│  ├─ action: 'resume_normal_chat' → Resume normal chat
│  └─ action: 'screening_question' → Show screening question
├─ source: 'article' → Article display
├─ source: 'faq' → FAQ response
└─ source: 'kb' → Knowledge Base response
```

## Components

### 1. ScreeningConfirmationDialog

**Purpose**: Menampilkan screening offer dan menunggu konfirmasi user.

**Props**:
```typescript
interface ScreeningConfirmationDialogProps {
  isOpen: boolean;
  message: string;
  onAccept: () => void;
  onDecline: () => void;
  isLoading: boolean;
}
```

**Example**:
```jsx
<ScreeningConfirmationDialog
  isOpen={showScreeningOffer}
  message="Saya melihat Anda sedang mengalami tekanan berat. Apakah Anda ingin melakukan screening singkat?"
  onAccept={handleAcceptScreening}
  onDecline={handleDeclineScreening}
  isLoading={isProcessing}
/>
```

**Behavior**:
- Show modal with screening offer message
- "Ya, lanjutkan screening" button → calls onAccept()
- "Tidak, terima kasih" button → calls onDecline()
- Disable buttons while loading
- Close on user action

---

### 2. ScreeningQuestion

**Purpose**: Display screening question dengan pilihan jawaban.

**Props**:
```typescript
interface ScreeningQuestionProps {
  question: {
    index: number;
    text: string;
    options: Array<{
      text: string;
      score: number;
    }>;
  };
  progress: {
    instrument: string;
    current_question: number;
    total_questions: number;
    progress_percentage: number;
  };
  onAnswer: (score: number) => void;
  isLoading: boolean;
  error?: string;
}
```

**Example**:
```jsx
<ScreeningQuestion
  question={{
    index: 0,
    text: "Dalam dua minggu terakhir, seberapa sering Anda merasa...",
    options: [
      { text: "Tidak sama sekali", score: 0 },
      { text: "Beberapa hari", score: 1 },
      { text: "Lebih dari setengah hari", score: 2 },
      { text: "Hampir setiap hari", score: 3 }
    ]
  }}
  progress={{
    instrument: "PHQ-9 (Depression)",
    current_question: 1,
    total_questions: 9,
    progress_percentage: 11
  }}
  onAnswer={handleAnswer}
  isLoading={isProcessing}
/>
```

**Behavior**:
- Display question text
- Show progress bar (current_question / total_questions)
- Display instrument name
- Show numbered options (0-3)
- User clicks option → calls onAnswer(score)
- Disable options while loading
- Show error message if invalid answer

---

### 3. ScreeningResult

**Purpose**: Display screening hasil dan rekomendasi.

**Props**:
```typescript
interface ScreeningResultProps {
  result: {
    instrument: string;
    total_score: number;
    category: string;
    description: string;
    risk_level: 'low' | 'medium' | 'high';
    recommendation: string;
  };
  showBookingOffer: boolean;
  onBooking: () => void;
  onContinueChat: () => void;
  isLoading: boolean;
}
```

**Example**:
```jsx
<ScreeningResult
  result={{
    instrument: "PHQ-9 (Depression)",
    total_score: 18,
    category: "Moderate-Severe Depression",
    description: "Anda mengalami gejala depresi sedang-parah...",
    risk_level: "high",
    recommendation: "Sangat penting untuk berkonsultasi dengan psikolog..."
  }}
  showBookingOffer={true}
  onBooking={handleBooking}
  onContinueChat={handleContinueChat}
/>
```

**Behavior**:
- Display result summary with score and category
- Color-coded by risk level:
  - Green for low
  - Yellow for medium
  - Red for high
- Show description and recommendation
- If showBookingOffer: Show "Book Consultation" button
- Show "Continue Chatting" button to resume normal chat
- Disable buttons while loading

---

### 4. ScreeningProgress

**Purpose**: Non-intrusive progress indicator.

**Props**:
```typescript
interface ScreeningProgressProps {
  progress: {
    instrument: string;
    current_question: number;
    total_questions: number;
    progress_percentage: number;
  };
}
```

**Example**:
```jsx
<ScreeningProgress
  progress={{
    instrument: "PHQ-9 (Depression)",
    current_question: 3,
    total_questions: 9,
    progress_percentage: 33
  }}
/>
```

**Behavior**:
- Compact progress bar showing current/total questions
- Show instrument name and progress percentage
- Display in chat header or sidebar
- Real-time update as user answers questions

---

## Chat Message Handler

**File**: `Chat.jsx` atau `ChatInterface.jsx`

```jsx
const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Screening state
  const [screeningState, setScreeningState] = useState(null); // 'offering', 'in_progress', null
  const [screeningOffer, setScreeningOffer] = useState(null);
  const [screeningQuestion, setScreeningQuestion] = useState(null);
  const [screeningProgress, setScreeningProgress] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [screeningResult, setScreeningResult] = useState(null);
  
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    const userMessage = inputValue.trim();
    setInputValue('');
    setIsLoading(true);
    
    try {
      // Add user message to chat
      setMessages(prev => [...prev, {
        type: 'user',
        content: userMessage,
        timestamp: new Date()
      }]);
      
      // Send to backend
      const response = await api.post('/chat/send', {
        message: userMessage
      });
      
      const data = response.data;
      
      // Handle different response types
      switch(data.source) {
        case 'state':
          handleStateResponse(data);
          break;
          
        case 'ai':
        case 'article':
        case 'faq':
        case 'kb':
          addBotMessage(data.message, data.source);
          break;
          
        default:
          addBotMessage(data.message || 'Maaf, ada kesalahan.');
      }
      
    } catch (error) {
      console.error('Chat error:', error);
      addBotMessage('Maaf, terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleStateResponse = (data) => {
    const { state, action, message } = data;
    
    switch(action) {
      case 'offer_screening':
        // User triggered emotional detection
        setScreeningState('offering');
        setScreeningOffer({
          message: message,
          emotional_score: data.emotional_score
        });
        addBotMessage(message, 'screening_offer');
        break;
        
      case 'resume_normal_chat':
        // User declined screening
        setScreeningState(null);
        setScreeningOffer(null);
        addBotMessage(message, 'bot');
        break;
        
      case 'screening_question':
        // First or next question
        if (data.screening_in_progress) {
          setScreeningState('in_progress');
          setScreeningQuestion(data.question);
          setScreeningProgress(data.progress);
          addBotMessage(data.question.text, 'screening_question', {
            question: data.question,
            progress: data.progress
          });
        }
        break;
        
      case 'error':
        // Error in screening
        addBotMessage(message, 'error');
        break;
        
      default:
        addBotMessage(message, 'bot');
    }
    
    // Handle screening completion
    if (data.screening_complete) {
      setScreeningState(null);
      setScreeningQuestion(null);
      setScreeningProgress(null);
      setScreeningResult(data.result);
      setShowResult(true);
      
      addBotMessage(
        `Screening selesai! Skor Anda: ${data.result.total_score} (${data.result.category})`,
        'screening_result',
        { result: data.result }
      );
    }
  };
  
  const handleAcceptScreening = async () => {
    // Send "ya" to backend
    setScreeningOffer(null);
    await handleSendMessage();
    setInputValue('Ya');
    // Note: This is simplified, actual implementation should send message directly
  };
  
  const handleDeclineScreening = async () => {
    // Send "tidak" to backend
    setScreeningOffer(null);
    setInputValue('Tidak, terima kasih');
    await handleSendMessage();
  };
  
  const handleScreeningAnswer = async (score) => {
    // Send numeric answer to backend
    setInputValue(String(score));
    await handleSendMessage();
  };
  
  const handleBookingClick = () => {
    // Redirect to booking page or open booking modal
    window.location.href = '/booking';
  };
  
  const handleContinueChat = () => {
    // Close result and resume normal chat
    setShowResult(false);
    setScreeningResult(null);
  };
  
  const addBotMessage = (content, source = 'bot', metadata = null) => {
    setMessages(prev => [...prev, {
      type: 'bot',
      content,
      source,
      metadata,
      timestamp: new Date()
    }]);
  };
  
  return (
    <div className="chat-container">
      {/* Chat messages */}
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.type}`}>
            {msg.type === 'user' ? (
              <p>{msg.content}</p>
            ) : (
              <>
                {msg.source === 'screening_question' && msg.metadata?.question ? (
                  <ScreeningQuestion
                    question={msg.metadata.question}
                    progress={msg.metadata.progress}
                    onAnswer={handleScreeningAnswer}
                    isLoading={isLoading}
                  />
                ) : msg.source === 'screening_result' && msg.metadata?.result ? (
                  <ScreeningResult
                    result={msg.metadata.result}
                    showBookingOffer={msg.metadata.result.risk_level === 'high'}
                    onBooking={handleBookingClick}
                    onContinueChat={handleContinueChat}
                  />
                ) : (
                  <p>{msg.content}</p>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      
      {/* Screening offer modal */}
      {screeningState === 'offering' && screeningOffer && (
        <ScreeningConfirmationDialog
          isOpen={true}
          message={screeningOffer.message}
          onAccept={handleAcceptScreening}
          onDecline={handleDeclineScreening}
          isLoading={isLoading}
        />
      )}
      
      {/* Screening progress indicator */}
      {screeningState === 'in_progress' && screeningProgress && (
        <ScreeningProgress progress={screeningProgress} />
      )}
      
      {/* Input area */}
      <div className="chat-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ketik pesan Anda..."
          disabled={isLoading || screeningState === 'in_progress'}
        />
        <button onClick={handleSendMessage} disabled={isLoading}>
          {isLoading ? 'Mengirim...' : 'Kirim'}
        </button>
      </div>
    </div>
  );
};

export default Chat;
```

---

## Styling Guide

### ScreeningQuestion Component

```css
.screening-question {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  margin: 16px 0;
}

.screening-question__progress {
  margin-bottom: 16px;
  font-size: 14px;
  opacity: 0.9;
}

.screening-question__progress-bar {
  height: 4px;
  background: rgba(255,255,255,0.3);
  border-radius: 2px;
  overflow: hidden;
  margin-top: 8px;
}

.screening-question__progress-bar-fill {
  height: 100%;
  background: white;
  transition: width 0.3s ease;
}

.screening-question__text {
  font-size: 18px;
  font-weight: 500;
  margin: 16px 0;
  line-height: 1.5;
}

.screening-question__options {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 20px;
}

.screening-question__option {
  padding: 12px 16px;
  background: rgba(255,255,255,0.2);
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
}

.screening-question__option:hover:not(:disabled) {
  background: rgba(255,255,255,0.3);
  border-color: white;
  transform: translateX(4px);
}

.screening-question__option:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### ScreeningResult Component

```css
.screening-result {
  padding: 24px;
  background: white;
  border-radius: 12px;
  border-left: 4px solid;
  margin: 16px 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.screening-result--low {
  border-left-color: #48bb78;
  background: rgba(72,187,120,0.05);
}

.screening-result--medium {
  border-left-color: #ed8936;
  background: rgba(237,137,54,0.05);
}

.screening-result--high {
  border-left-color: #f56565;
  background: rgba(245,101,101,0.05);
}

.screening-result__header {
  margin-bottom: 16px;
}

.screening-result__instrument {
  font-size: 14px;
  color: #718096;
  margin-bottom: 8px;
}

.screening-result__score {
  font-size: 28px;
  font-weight: bold;
  color: #2d3748;
  margin-bottom: 4px;
}

.screening-result__category {
  font-size: 16px;
  font-weight: 600;
}

.screening-result--low .screening-result__category {
  color: #48bb78;
}

.screening-result--medium .screening-result__category {
  color: #ed8936;
}

.screening-result--high .screening-result__category {
  color: #f56565;
}

.screening-result__description {
  font-size: 14px;
  color: #4a5568;
  line-height: 1.6;
  margin: 16px 0;
  padding: 12px;
  background: rgba(0,0,0,0.05);
  border-radius: 6px;
}

.screening-result__recommendation {
  font-size: 13px;
  color: #2d3748;
  padding: 12px;
  background: #f7fafc;
  border-radius: 6px;
  border-left: 3px solid #4299e1;
  margin: 16px 0;
}

.screening-result__actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.screening-result__button {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.screening-result__button-booking {
  background: #f56565;
  color: white;
}

.screening-result__button-booking:hover {
  background: #e53e3e;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(245,101,101,0.3);
}

.screening-result__button-continue {
  background: #4299e1;
  color: white;
}

.screening-result__button-continue:hover {
  background: #3182ce;
  transform: translateY(-2px);
}
```

---

## State Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                       CHAT INTERFACE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  User Message Input                                        │
│         │                                                  │
│         ↓                                                  │
│  POST /api/chat/send                                       │
│         │                                                  │
│         ↓                                                  │
│  Backend Processing                                        │
│  ├─ Conversation State Checking                            │
│  ├─ Emotion Detection                                      │
│  ├─ Screening Flow Management                              │
│  └─ Response Generation                                    │
│         │                                                  │
│         ↓                                                  │
│  Response Classification                                   │
│         │                                                  │
│  ┌──────┴──────┬──────────┬──────────┬───────────┐        │
│  │             │          │          │           │        │
│  ↓             ↓          ↓          ↓           ↓        │
│ AI         Article      FAQ       Article     State      │
│ Response    Result      Answer    Answer      Action     │
│                                                │         │
│                            ┌───────────────────┼────┐    │
│                            │                   │    │    │
│                     offering_screening        │    │    │
│                     │          │              │    │    │
│              ┌──────┴──────┐   │              │    │    │
│              │             │   │              │    │    │
│              ↓             ↓   ↓              ↓    ↓    │
│          ScreeningConfirm  │  screening_in_progress     │
│          Dialog            │  │                         │
│          │                 │  │                         │
│       ┌──┴──┐              │  ├─ ScreeningQuestion     │
│       │     │              │  │  Component             │
│       ↓     ↓              │  │                         │
│      Yes   No              │  ├─ ScreeningProgress     │
│       │     │              │  │  Indicator             │
│       │     └─ Resume      │  │                         │
│       │        normal_chat │  └─ On Answer: Process    │
│       │                    │     and Get Next Question  │
│       │     ┌──────────────┘                            │
│       ↓     ↓                                            │
│    screening_in_progress                                │
│       │                                                 │
│       ├─ Display Question 1                             │
│       │                                                 │
│       ├─ User Answers (0-3)                             │
│       │   ├─ Question 2                                 │
│       │   ├─ Question 3                                 │
│       │   ├─ ...                                        │
│       │   └─ Question 9 (Final)                         │
│       │                                                 │
│       ↓                                                 │
│    Screening Complete                                   │
│       ├─ Calculate Score                                │
│       ├─ Save Result to DB                              │
│       ├─ Display ScreeningResult                        │
│       │  ├─ Score & Category                            │
│       │  ├─ Recommendation                              │
│       │  └─ Booking Offer (if high risk)                │
│       │                                                 │
│       └─ Reset to normal_chat                           │
│          and Resume Chat                                │
│                                                         │
└─────────────────────────────────────────────────────────────┘
```

---

## LocalStorage Management

```javascript
// Save chat history
localStorage.setItem('chat_messages', JSON.stringify(messages));

// Load chat history
const savedMessages = JSON.parse(localStorage.getItem('chat_messages') || '[]');

// Clear chat on new session
localStorage.removeItem('chat_messages');

// Save screening results (optional, for offline access)
localStorage.setItem('last_screening_result', JSON.stringify(screeningResult));
```

---

## Error Handling

```jsx
const [error, setError] = useState(null);

const handleSendMessage = async () => {
  try {
    // ... send message ...
    setError(null);
  } catch (error) {
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      redirectToLogin();
    } else if (error.response?.status === 422) {
      // Invalid format
      setError('Format pesan tidak valid');
    } else {
      // Generic error
      setError(error.message || 'Terjadi kesalahan');
    }
  }
};

// Display error
{error && (
  <div className="error-message">
    <span>{error}</span>
    <button onClick={() => setError(null)}>×</button>
  </div>
)}
```

---

## Testing

### Unit Test Example (Jest)

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import ScreeningQuestion from './ScreeningQuestion';

describe('ScreeningQuestion', () => {
  const mockQuestion = {
    index: 0,
    text: "Test question?",
    options: [
      { text: "Option 1", score: 0 },
      { text: "Option 2", score: 1 },
      { text: "Option 3", score: 2 },
      { text: "Option 4", score: 3 }
    ]
  };
  
  const mockProgress = {
    instrument: "PHQ-9",
    current_question: 1,
    total_questions: 9,
    progress_percentage: 11
  };
  
  it('renders question text', () => {
    const mockOnAnswer = jest.fn();
    render(
      <ScreeningQuestion
        question={mockQuestion}
        progress={mockProgress}
        onAnswer={mockOnAnswer}
        isLoading={false}
      />
    );
    
    expect(screen.getByText('Test question?')).toBeInTheDocument();
  });
  
  it('calls onAnswer when option clicked', () => {
    const mockOnAnswer = jest.fn();
    render(
      <ScreeningQuestion
        question={mockQuestion}
        progress={mockProgress}
        onAnswer={mockOnAnswer}
        isLoading={false}
      />
    );
    
    fireEvent.click(screen.getByText('Option 2'));
    expect(mockOnAnswer).toHaveBeenCalledWith(1);
  });
  
  it('disables options while loading', () => {
    const mockOnAnswer = jest.fn();
    render(
      <ScreeningQuestion
        question={mockQuestion}
        progress={mockProgress}
        onAnswer={mockOnAnswer}
        isLoading={true}
      />
    );
    
    const buttons = screen.getAllByRole('button');
    buttons.forEach(btn => {
      expect(btn).toBeDisabled();
    });
  });
});
```

---

## Checklist

Frontend integration checklist:

- [ ] Create ScreeningConfirmationDialog component
- [ ] Create ScreeningQuestion component
- [ ] Create ScreeningResult component
- [ ] Create ScreeningProgress component
- [ ] Implement Chat.jsx with screening state management
- [ ] Add handleStateResponse() method
- [ ] Implement handleScreeningAnswer() method
- [ ] Add CSS styling for all screening components
- [ ] Implement error handling and display
- [ ] Add localStorage for chat history (optional)
- [ ] Write unit tests for each component
- [ ] Test full screening flow (emotion → offer → complete)
- [ ] Test error scenarios (invalid answers, network errors)
- [ ] Test booking offer and navigation
- [ ] Performance test with many messages
- [ ] Accessibility audit (keyboard navigation, ARIA labels)
- [ ] Mobile responsiveness testing
- [ ] Browser compatibility testing

## Related Files

- Backend: `app/services/chatbot_service.py`
- Backend: `app/screening/engine.py`
- Backend: `app/services/conversation_state_service.py`
- Backend: `app/services/emotion_detector.py`
- API Docs: `API_SCREENING_ENDPOINTS.md`
- Implementation Docs: `SCREENING_ENGINE_IMPLEMENTATION.md`

# Implementation Guide - UX Design System

## Quick Start for Developers

This guide helps you implement the UX/UI design system across the frontend codebase.

---

## 1. Setup & Configuration

### Tailwind CSS Configuration

Ensure `tailwind.config.js` includes the color palette:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        // Primary
        sky: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          600: '#0369A1',
          900: '#082F49',
        },
        // Status colors
        emerald: {
          50: '#F0FDF4',
          200: '#BBDF8D',
          600: '#059669',
        },
        amber: {
          50: '#FFFBEB',
          600: '#D97706',
        },
        orange: {
          50: '#FFF7ED',
          600: '#EA580C',
        },
        red: {
          50: '#FEF2F2',
          600: '#DC2626',
        },
        slate: {
          600: '#64748B',
          900: '#0F172A',
        },
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '64px',
      },
      borderRadius: {
        'rounded-3xl': '24px',
        'rounded-5xl': '32px',
      },
    },
  },
};
```

### Typography Setup

Create `globals.css`:

```css
/* Font imports */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  line-height: 1.6;
  color: #0F172A;
}

/* Heading styles */
h1 {
  font-size: 48px;
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

@media (max-width: 640px) {
  h1 {
    font-size: 32px;
  }
}

h2 {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

h3 {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
}

/* Body text */
.body-large {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.6;
  color: #0F172A;
}

.body-regular {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  color: #475569;
}

.body-small {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  color: #64748B;
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: UPPERCASE;
}
```

---

## 2. Component Implementation

### Button Component

Create `components/Button.jsx`:

```jsx
export const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = `
    font-bold rounded-3xl transition-all duration-300
    focus:ring-4 focus:ring-sky-200/30 focus:outline-none
  `;

  const variants = {
    primary: `
      bg-sky-600 text-white hover:bg-sky-700 hover:shadow-lg 
      hover:-translate-y-1 active:scale-95
    `,
    secondary: `
      bg-sky-50 text-sky-600 border-2 border-sky-600 
      hover:bg-sky-100 active:scale-95
    `,
    danger: `
      bg-red-600 text-white hover:bg-red-700 hover:shadow-lg 
      active:scale-95
    `,
    success: `
      bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg 
      active:scale-95
    `,
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg w-full',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
```

### Card Component

Create `components/Card.jsx`:

```jsx
export const Card = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseStyles = `
    rounded-5xl border transition-all duration-500
    group
  `;

  const variants = {
    default: `
      bg-white/95 border-sky-100 backdrop-blur-xl
      hover:shadow-2xl hover:shadow-sky-200/50 hover:-translate-y-2
    `,
    info: `
      bg-sky-50 border-sky-100 border-l-4 border-l-sky-600
    `,
    warning: `
      bg-yellow-50 border-yellow-200 border-l-4 border-l-yellow-500
    `,
    success: `
      bg-emerald-50 border-emerald-200 border-l-4 border-l-emerald-500
    `,
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className} p-6 md:p-8`} {...props}>
      {children}
    </div>
  );
};
```

### Input Component

Create `components/Input.jsx`:

```jsx
import { useState } from 'react';

export const Input = ({
  label,
  error,
  type = 'text',
  placeholder,
  ...props
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-bold text-sky-900 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`
          w-full px-4 py-3 rounded-2xl transition-all duration-200
          text-base bg-sky-50 border-2
          ${focused ? 'bg-white border-sky-600 ring-4 ring-sky-200/30' : 'border-sky-100'}
          ${error ? 'border-red-500 bg-red-50' : ''}
          focus:outline-none focus:ring-4 focus:ring-sky-200/30
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
        {...props}
      />
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  );
};
```

---

## 3. Page Implementation Checklist

### Dashboard Page

**File**: `pages/UserDashboard.jsx`

Implementation checklist:
- [ ] Import Navbar, Sidebar components
- [ ] Fetch screening results & booking history in parallel
- [ ] Display welcome message with user's full_name
- [ ] Render 4 menu cards with proper icons and colors
- [ ] Add loading spinner during data fetch
- [ ] Handle errors gracefully with error card
- [ ] Tab system for Screening Results & Booking History
- [ ] Empty state messages with CTA buttons
- [ ] Settings button links to /profile
- [ ] Responsive grid (1 column mobile, 2 columns desktop)
- [ ] Decorative orbs using absolute positioning

**Code structure**:
```jsx
const UserDashboard = () => {
  const { user } = useAuthStore();
  const [screeningResults, setScreeningResults] = useState([]);
  const [bookingHistory, setBookingHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (user?.role !== 'user') navigate('/');
    fetchData();
  }, []);

  const fetchData = async () => {
    const [res1, res2] = await Promise.all([
      api.get('/screening/results'),
      api.get('/bookings/my')
    ]);
    setScreeningResults(res1.data);
    setBookingHistory(res2.data);
  };

  return (
    <div className="min-h-screen bg-sky-100 flex flex-col">
      {/* Decorative orbs */}
      {/* Header with welcome */}
      {/* Menu grid */}
      {/* Tabs for results/history */}
    </div>
  );
};
```

### Chat Page

**File**: `pages/Chat.jsx`

Implementation checklist:
- [ ] Fetch current `conversationState` from backend
- [ ] Render messages with different bubbles (bot vs user)
- [ ] Implement 3 input modes based on state:
  - [ ] normal_chat: Text input + Send button
  - [ ] offering_screening: [Green] [Red] action buttons
  - [ ] screening_in_progress: Info message + disable input
- [ ] Add state indicator badge in header
- [ ] Handle message sending via API
- [ ] Auto-redirect to /screening when state changes to screening_in_progress
- [ ] Scroll to latest message
- [ ] Error handling with retry button
- [ ] Loading spinner during API call
- [ ] Message timestamp display

**Code structure**:
```jsx
const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [conversationState, setConversationState] = useState('normal_chat');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    const response = await api.post('/chat', { message: input });
    setMessages([...messages, { role: 'bot', text: response.message }]);
    setConversationState(response.state);
    
    if (response.action === 'redirect_to_screening') {
      setTimeout(() => navigate('/screening'), 1000);
    }
  };

  const getInputUI = () => {
    if (conversationState === 'normal_chat') {
      return <TextInput onSend={handleSend} />;
    } else if (conversationState === 'offering_screening') {
      return <ScreeningOfferButtons onRespond={handleScreeningResponse} />;
    } else if (conversationState === 'screening_in_progress') {
      return <ScreeningInProgressMessage />;
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <StateIndicatorBadge state={conversationState} />
      <MessageList messages={messages} />
      {getInputUI()}
    </div>
  );
};
```

### Screening Page

**File**: `pages/Screening.jsx`

Implementation checklist:
- [ ] Fetch screening questions from backend
- [ ] Display progress bar percentage
- [ ] Show current question (Q#/total)
- [ ] Render radio button options
- [ ] Track selected answers in state
- [ ] Previous/Next navigation
- [ ] Validate all questions answered before submit
- [ ] Calculate total score
- [ ] POST answers to backend
- [ ] Display results page with category card
- [ ] Show recommendations based on score
- [ ] Provide action buttons (Book, Back to Chat, Save PDF)

**Code structure**:
```jsx
const Screening = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  useEffect(() => {
    api.get('/screening/questions').then(res => setQuestions(res.data));
  }, []);

  const handleSubmit = async () => {
    const response = await api.post('/screening/submit', { answers });
    setResults(response);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return results ? (
    <ResultsPage results={results} />
  ) : (
    <div>
      <ProgressBar value={progress} />
      <QuestionCard question={questions[currentQuestion]} />
      <Navigation />
    </div>
  );
};
```

### Booking Page

**File**: `pages/Booking.jsx`

Implementation checklist:
- [ ] Implement 3-step form (Service → Psikolog → Confirm)
- [ ] Step indicator at top
- [ ] Service cards with price/duration
- [ ] Psychologist selection with profile cards
- [ ] Calendar widget for date selection
- [ ] Time slots for selected date
- [ ] Summary card on final step
- [ ] Payment method selection
- [ ] Form validation before proceeding
- [ ] Loading state during payment
- [ ] Confirmation page after success
- [ ] Back/Cancel buttons on each step

---

## 4. State Management Patterns

### Conversation State in Chat

```javascript
// In Chat.jsx
const [conversationState, setConversationState] = useState('normal_chat');

// After sending message
const response = await api.post('/chat', { message });
setConversationState(response.state); // Update from backend

// Conditional rendering
const renderInputArea = () => {
  switch(conversationState) {
    case 'normal_chat':
      return <TextInput />;
    case 'offering_screening':
      return <ScreeningOfferButtons />;
    case 'screening_in_progress':
      return <ScreeningBlockedMessage />;
    default:
      return null;
  }
};
```

### Dashboard Data Management

```javascript
// Fetch in parallel
useEffect(() => {
  Promise.all([
    api.get('/screening/results'),
    api.get('/bookings/my')
  ]).then(([screeningRes, bookingRes]) => {
    setScreeningResults(screeningRes.data);
    setBookingHistory(bookingRes.data);
  });
}, []);

// Update badges
const screeningBadge = screeningResults.length;
const bookingBadge = bookingHistory.length;
```

---

## 5. CSS Classes Reference

### Color Classes

```
Primary Blue:     bg-sky-600, text-sky-600, border-sky-600
Success Green:    bg-emerald-600, text-emerald-600
Warning Yellow:   bg-amber-600, text-amber-600
Error Red:        bg-red-600, text-red-600
Neutral Slate:    bg-slate-600, text-slate-600

Backgrounds:      bg-sky-50, bg-white
Text Dark:        text-slate-900
Text Light:       text-slate-600
```

### Component Classes

```
Card:           rounded-5xl border shadow-xl hover:shadow-2xl
Button:         rounded-3xl font-bold uppercase px-6 py-3
Input:          rounded-2xl px-4 py-3 bg-sky-50 border-2
Modal Overlay:  fixed inset-0 bg-black/30 backdrop-blur-sm
```

### Spacing Classes

```
Page padding:   p-8 md:p-10 lg:p-12
Card padding:   p-6 md:p-8
Section gap:    gap-8 md:gap-10
Element gap:    gap-4 md:gap-6
```

### Responsive Classes

```
Mobile first:    max-w-md
Tablet:          md:grid-cols-2 md:gap-8
Desktop:         lg:grid-cols-3 lg:gap-10 lg:px-20
Grid auto:       grid-cols-1 md:grid-cols-2 gap-8
```

---

## 6. Common Patterns

### Loading State Pattern

```jsx
if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-100">
      <div className="text-center">
        <Loader2 className="animate-spin text-sky-600 mb-4 mx-auto" />
        <p className="text-sky-900 font-bold">Memuat...</p>
      </div>
    </div>
  );
}
```

### Error Handling Pattern

```jsx
if (error) {
  return (
    <Card variant="warning">
      <div className="flex items-start gap-4">
        <AlertCircle className="text-red-600 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-bold text-red-900">Error</h3>
          <p className="text-red-700 text-sm">{error}</p>
          <Button onClick={() => retry()}>Coba Lagi</Button>
        </div>
      </div>
    </Card>
  );
}
```

### Empty State Pattern

```jsx
if (items.length === 0) {
  return (
    <div className="text-center py-12">
      <FileText className="mx-auto text-slate-400 mb-4" size={48} />
      <h3 className="font-bold text-slate-900 mb-2">Belum ada hasil</h3>
      <p className="text-slate-600 mb-6">Lakukan screening untuk mulai</p>
      <Button onClick={() => navigate('/screening')}>
        Mulai Screening
      </Button>
    </div>
  );
}
```

### Action Buttons Pattern

```jsx
<div className="flex gap-4">
  <Button variant="primary" onClick={handleConfirm}>
    Konfirmasi
  </Button>
  <Button variant="secondary" onClick={handleCancel}>
    Batalkan
  </Button>
</div>
```

---

## 7. Accessibility Implementation

### Semantic HTML

```jsx
// Good
<button onClick={handleClick}>Send Message</button>
<a href="/chat">Go to Chat</a>
<input type="email" aria-label="Email address" />
<label htmlFor="email">Email:</label>
<input id="email" type="email" />

// Avoid
<div onClick={handleClick} role="button">Send</div>
<span onClick={() => navigate('/chat')}>Go</span>
```

### ARIA Labels

```jsx
// For icon buttons
<button aria-label="Send message" onClick={handleSend}>
  <Send size={24} />
</button>

// For loading state
<div role="status" aria-live="polite">
  <Loader2 className="animate-spin" />
  <span>Loading...</span>
</div>

// For alerts
<div role="alert" className="bg-red-50 border border-red-200 p-4">
  Error message here
</div>
```

### Keyboard Navigation

```jsx
<input
  onKeyDown={(e) => {
    if (e.key === 'Enter') handleSend();
    if (e.key === 'Escape') handleCancel();
  }}
/>
```

---

## 8. Testing Checklist

### Component Tests

```javascript
describe('UserDashboard', () => {
  it('should fetch screening results on mount', () => {});
  it('should display menu cards for user role', () => {});
  it('should switch tabs when clicked', () => {});
  it('should show loading state while fetching', () => {});
  it('should display error message on API failure', () => {});
});
```

### Integration Tests

```javascript
describe('Chat to Screening Flow', () => {
  it('should show screening offer buttons when state changes', () => {});
  it('should redirect to screening when user accepts', () => {});
  it('should reset state when screening completes', () => {});
});
```

### Accessibility Tests

```javascript
describe('Accessibility', () => {
  it('should have proper heading hierarchy', () => {});
  it('should have sufficient color contrast', () => {});
  it('should be keyboard navigable', () => {});
  it('should announce loading states to screen readers', () => {});
});
```

---

## 9. Performance Optimization

### Image Optimization

```jsx
// Use Next.js Image component (if available)
import Image from 'next/image';

<Image
  src="/psychologist.jpg"
  alt="Dr. Andi"
  width={200}
  height={200}
  className="rounded-full"
  loading="lazy"
/>

// Or with regular img
<img
  src="/psychologist.jpg"
  alt="Dr. Andi"
  loading="lazy"
  className="rounded-full"
/>
```

### Code Splitting

```javascript
// Lazy load heavy pages
const Screening = lazy(() => import('./pages/Screening'));
const Booking = lazy(() => import('./pages/Booking'));

// In Routes
<Suspense fallback={<LoadingSpinner />}>
  <Route path="/screening" element={<Screening />} />
  <Route path="/booking" element={<Booking />} />
</Suspense>
```

### Caching Strategy

```javascript
// Cache API responses
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});
```

---

## 10. Quick Reference Checklist

### Before Committing Changes

- [ ] Color scheme matches design system
- [ ] Typography follows guidelines (sizes, weights)
- [ ] Spacing uses design tokens (4px base unit)
- [ ] Buttons have correct variant + styling
- [ ] Cards use proper border-radius (24px/32px)
- [ ] Hover states implemented
- [ ] Loading states added
- [ ] Error messages are clear
- [ ] Empty states designed
- [ ] Mobile responsive (test on 320px, 768px, 1024px)
- [ ] Touch targets minimum 44px
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast >= 4.5:1
- [ ] Alt text on images
- [ ] Form labels associated with inputs
- [ ] Form validation messages present
- [ ] No console errors/warnings
- [ ] Performance optimized (images, code splitting)
- [ ] Accessibility tested (screen reader, keyboard)

---

## Implementation Tips

1. **Use design tokens**: Always reference colors, spacing from `tailwind.config.js`
2. **Mobile first**: Build mobile layout first, then add media queries
3. **Reuse components**: Use Button, Card, Input throughout
4. **Consistent spacing**: Use 4px base unit (sm, md, lg, xl, etc.)
5. **Test on devices**: Don't just test in browser dev tools
6. **Ask for feedback**: Get reviews from users before finalizing
7. **Document decisions**: If deviating from design, document why
8. **Iterate quickly**: Small changes, frequent commits

---

This guide should help you implement the UX design system consistently across the entire frontend. If you have questions, refer back to the design system documentation.

# User Dashboard - Central Hub System

## Overview
The User Dashboard serves as the central hub for regular users (role='user'). It provides organized access to four main features and displays real-time data from the backend.

## Location
- **Route**: `/dashboard`
- **Access**: Users with role = 'user' only
- **Navigation**: Sidebar "Dashboard" link points to `/dashboard` for users

## Architecture

### Components Structure
```
UserDashboard
├── Navbar (top navigation)
├── Sidebar (main navigation)
└── Main Content
    ├── Header Section
    │   ├── Welcome message
    │   └── Settings button
    ├── Menu Grid (4 menu items)
    │   ├── Chat Konsultasi Awal
    │   ├── Hasil Screening
    │   ├── Booking Psikolog
    │   └── Riwayat Booking
    └── Tab Content (dynamic)
        ├── Screening Results View
        └── Booking History View
```

## Four Main Menu Items

### 1. **Chat Konsultasi Awal** (Chat Consultation)
```javascript
{
  id: 'chat',
  title: 'Chat Konsultasi Awal',
  description: 'Berbincang dengan asisten AI kami',
  icon: MessageCircle,
  color: 'bg-sky-600',
  link: '/chat'
}
```

**Features:**
- Direct link to Chat page (`/chat`)
- Icon: MessageCircle (blue)
- Allows users to start AI consultation immediately
- No badge needed (instant access)

**Flow:**
```
User clicks → Navigate to /chat
```

---

### 2. **Hasil Screening** (Screening Results)
```javascript
{
  id: 'screening',
  title: 'Hasil Screening',
  description: 'Lihat hasil evaluasi kesehatan mental Anda',
  icon: FileText,
  color: 'bg-blue-600',
  badge: screeningResults.length
}
```

**Features:**
- Shows badge with number of completed screenings
- Displays screening results in expandable view
- Shows:
  - Screening name
  - Category result (status)
  - Total score
  - Completion date
- "Mulai Screening" button if no results exist
- Links to `/screening` if user wants to do new screening

**Data Displayed:**
```javascript
{
  screening: { title: "Anxiety Assessment" },
  category_result: "Moderate",
  total_score: 65,
  created_at: "2026-02-21"
}
```

**Flow:**
```
User clicks → Show screening results tab
              OR
              Show "Mulai Screening" button if empty
```

---

### 3. **Booking Psikolog** (Psychologist Booking)
```javascript
{
  id: 'booking',
  title: 'Booking Psikolog',
  description: 'Jadwalkan sesi konsultasi dengan profesional',
  icon: Calendar,
  color: 'bg-primary-600',
  link: '/booking'
}
```

**Features:**
- Direct link to Booking page (`/booking`)
- Icon: Calendar (primary)
- Navigate to full booking interface
- Shows available services and schedules

**Flow:**
```
User clicks → Navigate to /booking (UserBooking component)
```

---

### 4. **Riwayat Booking** (Booking History)
```javascript
{
  id: 'history',
  title: 'Riwayat Booking',
  description: 'Kelola dan lihat status booking Anda',
  icon: History,
  color: 'bg-purple-600',
  badge: bookingHistory.length
}
```

**Features:**
- Shows badge with number of bookings
- Displays booking history in expandable view
- Shows:
  - Service name
  - Status (paid, pending_payment, cancelled, etc.)
  - Date and time
  - Total price
  - "Lihat Detail" button for each booking
- "Lihat Paket Layanan" button if no bookings exist

**Data Displayed:**
```javascript
{
  service: { name: "Konsultasi Individual" },
  status: "paid",
  schedule: {
    specific_date: "2026-03-15",
    start_time: "10:00",
    end_time: "11:00"
  },
  total_price: 300000
}
```

**Status Colors:**
- `paid` → Emerald (green)
- `pending_payment` → Yellow
- `cancelled` → Red
- `other` → Blue

**Flow:**
```
User clicks → Show booking history tab
              OR
              Show "Lihat Paket Layanan" button if empty
```

---

## Data Fetching

### API Endpoints Used
```javascript
GET /screening/results        // Fetch screening results
GET /bookings/my              // Fetch user's bookings
```

### Error Handling
- All errors caught gracefully
- Displays empty state with action button
- Shows error message if data fetch fails

### Loading State
- Displays loader during initial data fetch
- Prevents interaction during loading
- Shows spinner with "Memuat dashboard..." message

---

## UI Features

### Menu Items Design
- **Cards**: White background with hover effects
- **Icons**: 16x16 px, colored backgrounds
- **Badges**: Show count of results/bookings
- **Hover**: Scale up, shadow increase, elevation effect
- **Transitions**: Smooth 500ms transitions

### Tab Content
- **Screening Results View**: Grid of result cards
- **Booking History View**: Timeline-like display
- **Empty States**: Icon + message + CTA button

### Header Section
- **Welcome Message**: "Selamat datang, {full_name}"
- **Settings Link**: "Pengaturan" button → `/profile`
- **Responsive**: Flexbox layout that adapts to screen size

---

## Role-Based Access

### Access Control
```javascript
if (user?.role !== 'user') {
  navigate('/');
}
```

- **Only users**: Can access `/dashboard`
- **Admin/Psikolog**: Redirected to `/` (landing page)
- **Check on mount**: Validation on component load

### Navigation Links
```
Admin/Psikolog users:
- Dashboard → /admin/dashboard (admin) or /psikolog/dashboard (psikolog)

Regular users:
- Dashboard → /dashboard (THIS PAGE)
```

---

## Integration with Chat Page

### State Awareness
The Chat page now has a mode indicator label showing:
- **Chat Mode** (blue): Normal conversation
- **Screening Offer Mode** (yellow): Waiting for yes/no response
- **Screening Mode** (orange): Screening in progress

Users can access Chat from:
1. Dashboard → "Chat Konsultasi Awal" menu
2. Sidebar → "Dashboard" → "Chat Konsultasi Awal"
3. Direct URL: `/chat`

---

## Integration with Screening

### Screening Flow
1. User clicks "Chat Konsultasi Awal"
2. Chat with AI
3. AI offers screening (state = offering_screening)
4. User clicks "Ya, Saya Mau"
5. Auto-redirect to `/screening` (state = screening_in_progress)
6. User completes screening questions
7. Results stored in database
8. User returns to dashboard → sees results in "Hasil Screening"

### From Dashboard
1. Click "Hasil Screening"
2. If empty, click "Mulai Screening"
3. Navigate to `/screening`
4. Complete screening
5. Results appear in dashboard

---

## Integration with Booking

### Booking Flow
1. Click "Booking Psikolog" → Navigate to `/booking`
2. Select service and schedule
3. Complete payment setup
4. Booking created
5. Return to dashboard → see booking in "Riwayat Booking"

### From Dashboard
1. Click "Riwayat Booking"
2. View all bookings with status
3. Click "Lihat Detail" for specific booking
4. View full booking details

---

## Responsive Design

### Breakpoints
- **Mobile** (max-width: 768px): 1 column menu grid
- **Tablet** (768px - 1024px): 2 column menu grid
- **Desktop** (1024px+): 2 column menu grid

### Layout Classes
```jsx
<section className="grid grid-cols-1 md:grid-cols-2 gap-8">
```

---

## Styling & Theme Support

### Design System
- **Colors**: Sky blue primary, white backgrounds, gradient accents
- **Typography**: Font black, uppercase labels, tracking
- **Shadows**: Generous shadows for depth (shadow-2xl)
- **Borders**: Sky-100 color for subtle separation
- **Rounded**: 4xl and 3xl border radius (rounded corners)

### Interactive Elements
- **Hover States**: Scale up, shadow increase, background change
- **Active States**: Bold colors, scale transform
- **Disabled States**: Opacity 50%
- **Loading States**: Spinner animation

---

## Files Changed

### New Files
- `frontend/src/pages/UserDashboard.jsx` (357 lines)
- `frontend/USER_DASHBOARD_GUIDE.md` (this file)

### Modified Files
- `frontend/src/App.jsx`: Added UserDashboard import and route
- `frontend/src/components/Sidebar.jsx`: Updated dashboard path for users
- `frontend/src/pages/Chat.jsx`: Added mode indicator label

---

## API Contract

### Screening Results Response
```json
{
  "id": "screening-result-id",
  "user_id": "user-id",
  "screening": {
    "id": "screening-id",
    "title": "Anxiety Assessment"
  },
  "total_score": 65,
  "category_result": "Moderate",
  "created_at": "2026-02-21T10:30:00Z"
}
```

### Booking History Response
```json
{
  "id": "booking-id",
  "user_id": "user-id",
  "service": {
    "id": "service-id",
    "name": "Konsultasi Individual"
  },
  "schedule": {
    "id": "schedule-id",
    "specific_date": "2026-03-15",
    "start_time": "10:00",
    "end_time": "11:00",
    "day_of_week": "Monday"
  },
  "status": "paid",
  "total_price": 300000,
  "created_at": "2026-02-21T10:30:00Z"
}
```

---

## Testing Checklist

- [ ] Dashboard loads for users only
- [ ] Admin/Psikolog redirects to home
- [ ] Screening results display correctly
- [ ] Booking history shows correct status colors
- [ ] Menu items navigate to correct pages
- [ ] Empty states show proper CTAs
- [ ] Settings button links to profile
- [ ] Responsive design on mobile/tablet
- [ ] Chat mode indicator updates in real-time
- [ ] Data refreshes on component mount

---

## Future Enhancements

1. **Real-time Updates**: WebSocket for live booking status
2. **Filtering**: Filter bookings by date/status/service
3. **Sorting**: Sort results by date, score, status
4. **Export**: Download screening results as PDF
5. **Notifications**: Badge alerts for new messages
6. **Quick Actions**: Shortcuts to reschedule/cancel bookings
7. **Analytics**: Dashboard stats (total consultations, etc.)
8. **Preferences**: Customize menu order or visibility
9. **Dark Mode**: Full theme support
10. **Multi-language**: i18n support for Indonesian/English

---

## Known Limitations

- Screening results API endpoint needs backend implementation
- Booking history pagination not implemented
- No real-time status updates for bookings
- Settings link goes to profile page (not dashboard settings)
- No export/print functionality for results

---

## Security Considerations

✅ **Protected Route**: Only users with role='user' can access
✅ **JWT Authentication**: All API calls use authenticated token
✅ **Input Validation**: None needed (display only)
✅ **Data Sanitization**: API responses are trusted

---

## Performance Notes

- Parallel data fetching (both requests at once)
- No unnecessary re-renders (clean state management)
- Efficient conditional rendering
- CSS transitions are GPU-accelerated
- Images/icons are lightweight vector-based

---

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 12+)
- IE11: ❌ Not supported

---

## Support

For issues or feature requests, contact the development team with:
- Page: User Dashboard (`/dashboard`)
- Browser: [browser name/version]
- Steps to reproduce: [detailed steps]
- Expected vs actual behavior: [description]

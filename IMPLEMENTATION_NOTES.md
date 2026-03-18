# Implementation Notes - Manajemen Layanan

## Architecture Overview

```
Manajemen Layanan (Admin Panel)
├── Jadwal (AdminSchedule.jsx)
│   ├── Psikolog Selection
│   ├── Weekly Schedule View
│   ├── Monthly Calendar
│   └── CRUD Operations
├── Booking (AdminBookings.jsx) 
│   ├── Janji Temu Tab (Table + Analytics)
│   ├── Layanan Tab (Service Management)
│   ├── Psikolog Tab (Psychologist List)
│   └── Filters & Actions
└── Psikolog (AdminPsikolog.jsx)
    ├── Grid View with Cards
    ├── Search & Filter
    ├── CRUD Operations
    └── Service Assignment
```

---

## Database Schema

### Core Tables

#### users
```sql
- id (UUID, PRIMARY KEY)
- username (VARCHAR, UNIQUE)
- full_name (VARCHAR)
- email (VARCHAR, UNIQUE)
- phone_number (VARCHAR)
- role (ENUM: 'admin', 'psikolog', 'user')
- password_hash (VARCHAR)
- created_at (DATETIME)
```

#### service_schedules
```sql
- id (UUID, PRIMARY KEY)
- psychologist_id (FK → users.id)
- service_id (FK → services.id)
- day_of_week (ENUM: 'Senin'-'Minggu')
- specific_date (DATE, nullable)
- start_time (TIME)
- end_time (TIME)
- slot_duration (INT, minutes)
- max_slots (INT)
- is_active (BOOLEAN)
- created_at (DATETIME)
```

#### services
```sql
- id (UUID, PRIMARY KEY)
- name (VARCHAR)
- description (TEXT)
- duration_minutes (INT)
- price (FLOAT)
- is_active (BOOLEAN)
- created_at (DATETIME)
```

#### bookings
```sql
- id (UUID, PRIMARY KEY)
- user_id (FK → users.id)
- schedule_id (FK → service_schedules.id)
- service_id (FK → services.id)
- total_price (FLOAT)
- dp_amount (FLOAT)
- remaining_amount (FLOAT)
- status (VARCHAR: 'pending_payment', 'dp_confirmed', 'paid', 'completed', 'cancelled')
- created_at (DATETIME)
- completed_at (DATETIME, nullable)
- cancelled_at (DATETIME, nullable)
```

### Relationships
```
User (psikolog)
  ↓ 1:N
ServiceSchedule
  ↓ 1:N
Booking
  ↓ N:1
User (patient/pasien)

Service
  ↓ 1:N
Booking
```

---

## Frontend Implementation Details

### AdminPsikolog.jsx

#### State Management
```javascript
- psychologists: User[] // Filtered to role='psikolog'
- services: Service[]
- loading: boolean
- searchTerm: string
- editingId: string | null
- showModal: boolean
- psychologistForm: {
    name, specialization, email, phone, bio,
    is_active, service_ids
  }
```

#### API Calls
```
GET /users → filter(role='psikolog')
POST /users → Create psikolog (role='psikolog')
PUT /users/{id} → Update user
DELETE /users/{id} → Delete user
GET /admin/services → Get available services
```

#### Data Flow
```
1. useEffect → fetchData()
2. fetchData() → GET /users + GET /admin/services
3. Filter users to psychologists only
4. Display in grid view with cards
5. On action (create/edit/delete) → API call
6. Show toast notification
7. Refetch data
```

#### Validation
```javascript
- Nama harus diisi (trim required)
- Spesialisasi harus diisi (trim required)
- Email harus diisi untuk psikolog baru
- Validation sebelum form submit
- Confirmation dialog sebelum delete
```

#### Error Handling
```javascript
try {
  // API call
} catch (err) {
  console.error('Error:', err);
  toast.error(err.response?.data?.msg || 'Default message');
}
```

---

### AdminSchedule.jsx

#### State Management
```javascript
- psychologists: User[] // role='psikolog'
- selectedPsychologist: User
- schedules: ServiceSchedule[]
- loading: boolean
- currentMonth: Date
- showScheduleModal: boolean
- editingScheduleId: string | null
- scheduleForm: {
    day_of_week, start_time, end_time,
    slot_duration, is_active
  }
```

#### Dual Views
1. **Weekly Schedule**: Shows schedules grouped by day
2. **Monthly Calendar**: Shows month overview

#### API Calls
```
GET /users (filter role='psikolog')
GET /admin/psychologists/{id}/schedules
POST /admin/psychologists/{id}/schedules
PUT /admin/schedules/{id}
DELETE /admin/schedules/{id}
```

#### Validation
```javascript
- start_time harus diisi
- end_time harus diisi
- start_time < end_time (error if not)
- slot_duration >= 15 menit
```

#### UI Features
- Psikolog selection buttons (highlight active)
- Weekly grid (7 columns for days)
- Schedule cards with edit/delete on hover
- Monthly calendar navigation
- Empty state messages

---

### AdminBookings.jsx

#### State Management
```javascript
- bookings: Booking[]
- filteredBookings: Booking[]
- analytics: AnalyticsData
- activeTab: 'bookings' | 'services' | 'psychologists'
- statusFilter: string
- screeningLevelFilter: string
- loading: boolean
- error: string | null
```

#### Three Tabs

##### Tab 1: Janji Temu (Bookings)
- Analytics cards (5 metrics)
- Risk warning banner (if high-level pending)
- Filter controls
- Interactive table
- Booking actions (confirm/cancel)

##### Tab 2: Layanan (Services)
- Service cards grid
- Create/Edit/Delete modals
- Active status toggle

##### Tab 3: Psikolog (Psychologists)
- Psychologist list with details
- Services handled display
- Create/Edit/Delete modals
- Schedule management modal

#### API Calls
```
GET /admin/bookings
GET /admin/bookings-analytics
GET /admin/services
GET /users (filter role='psikolog')
POST/PUT/DELETE /admin/services
GET /admin/psychologists/{id}/schedules
POST /admin/psychologists/{id}/schedules
DELETE /admin/schedules/{id}
PATCH /admin/bookings/{id}/status
```

#### Error Handling
```javascript
- Loading state with spinner
- Error state with retry button
- Graceful serialization fallback
- Console logging for debugging
- Try-catch per action
```

---

## Backend Implementation Details

### Error Handling in booking_routes.py

#### Enhanced admin_view_all_bookings()
```python
try:
    # Fetch and serialize bookings
    # If single booking errors:
    #   - Catch error
    #   - Log to console
    #   - Return partial data with error flag
except Exception as e:
    # Catch all and return 500 with error message
    print(f"Error: {str(e)}")
```

#### Graceful Degradation
- If booking serialization fails → return basic fields
- If schedule missing → null instead of error
- If service missing → null in response
- If user missing → null but booking still returned

---

## API Response Format

### GET /admin/bookings
```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "user": {
      "id": "uuid",
      "full_name": "Nama Pasien",
      "email": "email@example.com"
    },
    "service": {
      "id": "uuid",
      "name": "Konsultasi Umum"
    },
    "schedule": {
      "id": "uuid",
      "day_of_week": "Senin",
      "start_time": "09:00",
      "end_time": "17:00"
    },
    "psychologist": {
      "id": "uuid",
      "full_name": "Dr. Psikolog"
    },
    "status": "pending_payment",
    "total_price": 100000,
    "latest_screening": {
      "category_result": "Sedang",
      "total_score": 45
    },
    "created_at": "2025-02-22T10:00:00",
    "payments": []
  }
]
```

### GET /users (filtered to psychologists)
```json
[
  {
    "id": "uuid",
    "username": "dr_john",
    "full_name": "Dr. John",
    "email": "john@example.com",
    "role": "psikolog",
    "created_at": "2025-01-01T00:00:00"
  }
]
```

### GET /admin/psychologists/{id}/schedules
```json
[
  {
    "id": "uuid",
    "day_of_week": "Senin",
    "start_time": "09:00",
    "end_time": "17:00",
    "slot_duration": 60,
    "is_active": true,
    "created_at": "2025-02-22T10:00:00"
  }
]
```

---

## Key Features Implemented

### ✅ AdminPsikolog.jsx
- [x] Query psikolog dari /users endpoint
- [x] Filter role='psikolog' on frontend
- [x] CRUD operations: Create/Read/Update/Delete
- [x] Form validation: nama, spesialisasi required
- [x] Search & filter by name/spesialisasi
- [x] Statistics: total, aktif, tidak aktif
- [x] Service assignment to psychologist
- [x] Loading & error states
- [x] Toast notifications
- [x] Confirmation dialogs

### ✅ AdminSchedule.jsx
- [x] Psychologist selection interface
- [x] Weekly schedule grid view (7 days)
- [x] Monthly calendar navigation
- [x] Full CRUD for schedules
- [x] Time validation (start < end)
- [x] Duration validation (min 15 min)
- [x] Edit & delete with confirmation
- [x] Empty state messages
- [x] Loading state with spinner
- [x] Error handling & logging

### ✅ AdminBookings.jsx
- [x] 3-tab interface (Bookings/Services/Psychologists)
- [x] Booking table with details
- [x] Booking analytics dashboard
- [x] Risk indicator for high-level cases
- [x] Filters: status, screening level
- [x] Actions: confirm, cancel booking
- [x] Service management
- [x] Psychologist management
- [x] Error state with retry
- [x] Loading state
- [x] Data relationships display

---

## Testing Strategy

### Unit Tests (if added later)
```
- Validation logic
- Date/time comparisons
- Filter logic
- Serialization/deserialization
```

### Integration Tests
```
- API call chains
- Data relationships
- Error scenarios
- Data persistence
```

### E2E Tests
```
- Complete workflows
- User interactions
- Form submissions
- Navigation flows
```

---

## Performance Considerations

### Frontend
- Parallel API calls with Promise.all()
- Memoization for filtering
- Lazy load data on tab click
- Debounce search input
- List virtualization (if 1000+ items)

### Backend
- Database indexes on foreign keys
- Query optimization (select specific fields)
- Pagination for large datasets (future)
- Cache frequently accessed data

### Database
- Index on users.role (for psikolog filtering)
- Index on service_schedules.psychologist_id
- Index on bookings.status
- Index on bookings.created_at

---

## Security Considerations

### Authentication
- JWT token validation on every request
- Role-based access control (admin only)
- Token expiration (1 day default)

### Authorization
- @jwt_required() decorator on all admin routes
- Role check: claims.get('role') != 'admin'
- 403 Forbidden if not authorized

### Input Validation
- Form validation on frontend
- Backend input sanitization
- SQL injection prevention (ORM)
- XSS prevention (React escaping)

### Data Privacy
- User passwords hashed with bcrypt
- Sensitive data not logged
- HTTPS recommended for production

---

## Troubleshooting Guide

### Common Issues

1. **"Gagal mengambil data" on Booking page**
   - Check backend running
   - Check database has booking data
   - Check JWT token valid
   - Check console for error details

2. **"Belum ada psikolog terdaftar" on Schedule page**
   - Normal if no psychologists created
   - Go to Psikolog tab and create one
   - Refresh Schedule page

3. **Validation errors not showing**
   - Check browser console for errors
   - Verify form fields have required attributes
   - Check toast notification library loaded

4. **Schedule not saving**
   - Check start_time < end_time
   - Check duration >= 15
   - Check all required fields filled
   - Check backend error logs

### Debug Checklist
- [ ] Browser console (F12) - any errors?
- [ ] Network tab - API status 200?
- [ ] Backend logs - any error messages?
- [ ] Database - data exists?
- [ ] JWT token - valid and not expired?
- [ ] CORS headers - if different domain?

---

## Future Enhancements

### Phase 2 (Planned)
- [ ] Calendar UI library (react-big-calendar)
- [ ] Bulk operations (delete multiple)
- [ ] Export data (CSV/PDF)
- [ ] Pagination for large lists
- [ ] Advanced filtering & sorting
- [ ] Psychologist availability status
- [ ] Booking confirmation emails
- [ ] SMS notifications

### Phase 3 (Advanced)
- [ ] Real-time updates (WebSocket)
- [ ] Audit logs (who changed what)
- [ ] Backup & restore
- [ ] Performance analytics
- [ ] Integration with payment gateway
- [ ] Multi-language support
- [ ] Dark mode

---

## Code Quality

### Linting
```bash
npm run lint
# Should pass with 0 errors in these files:
# - AdminBookings.jsx
# - AdminSchedule.jsx
# - AdminPsikolog.jsx
```

### Best Practices Followed
- ✅ Component separation of concerns
- ✅ Error handling in all async operations
- ✅ Loading states for better UX
- ✅ Descriptive variable/function names
- ✅ Consistent code formatting
- ✅ DRY principle (Don't Repeat Yourself)
- ✅ Proper dependency arrays in useEffect
- ✅ No unnecessary console.log in production

---

## Documentation Files

- **DEBUGGING_GUIDE.md**: Step-by-step debugging procedures
- **TESTING_CHECKLIST.md**: Comprehensive test cases
- **IMPLEMENTATION_NOTES.md**: This file (technical details)
- **API Documentation**: In code comments and this doc

---

## Contact & Support

For issues or questions:
1. Check DEBUGGING_GUIDE.md
2. Check TESTING_CHECKLIST.md
3. Review error logs
4. Check database integrity
5. Clear cache and retry

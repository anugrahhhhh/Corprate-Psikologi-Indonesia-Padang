# Debugging Guide - Manajemen Layanan

## Problem 1: Booking Dashboard - "Gagal mengambil data"

### Symptoms:
- Red error banner "TERJADI KESALAHAN" dengan message "Gagal mengambil data"
- Tombol "Coba Lagi" tersedia

### Root Causes:
1. **Backend error pada endpoint `/admin/bookings`**
2. **Database relationship issue (User/Schedule/Service)**
3. **Token JWT expired atau tidak valid**
4. **Backend server tidak running**

### How to Debug:

#### Step 1: Check Browser Console
```
Open DevTools (F12) → Console tab
Look for error messages from API call
Should show detailed error from server
```

#### Step 2: Check Backend Logs
```
Terminal running Flask server should show:
- "Error in admin_view_all_bookings: {error details}"
- "Error serializing booking {id}: {error details}"
```

#### Step 3: Verify Database
```
Bookings table should have:
- id, user_id (not null - FK to users)
- schedule_id (FK to service_schedules)
- service_id (FK to services)
- status, total_price, etc
```

#### Step 4: Check JWT Token
```
Open DevTools → Application → Local Storage
Check if "token" exists and not empty
Open https://jwt.io and paste token to decode
Check if "role": "admin" is present
Check expiration time
```

### Solution Checklist:
- [ ] Restart backend server: `python run.py`
- [ ] Check database has booking data
- [ ] Verify admin user has role='admin'
- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Re-login to get fresh JWT token
- [ ] Check backend error logs for specific error

---

## Problem 2: Schedule Page - "Belum ada psikolog terdaftar"

### Symptoms:
- Message appears even if psikolog exists
- Empty state is shown

### Root Causes:
1. **No psychologist (role='psikolog') in users table**
2. **API `/users` not returning data**
3. **Filter by role not working properly**

### How to Debug:

#### Step 1: Check Browser Console
```
DevTools → Network tab
Click on `users` request
Check Response: should be array of users with role='psikolog'
```

#### Step 2: Add Psikolog
Go to Menu: **Dashboard → Manajemen Layanan → Psikolog**
Click "Tambah Psikolog" and fill form

#### Step 3: Verify Database
```
SELECT * FROM users WHERE role='psikolog';
Should return at least 1 row with:
- full_name, email, phone_number
- role='psikolog'
```

### Solution Checklist:
- [ ] Go to Psikolog page and create test psikolog
- [ ] Verify `GET /users` returns psikolog data
- [ ] Check browser console for filter errors
- [ ] Refresh page after adding psikolog

---

## API Endpoints - Quick Reference

### Working Endpoints ✅
```
GET /users
  - Returns all users (filter role='psikolog' on frontend)
  - Response: [{id, username, full_name, email, role, ...}]

GET /admin/bookings
  - Returns all bookings with full details
  - Response: [{id, user, psychologist, schedule, service, ...}]

GET /admin/bookings-analytics
  - Returns booking statistics
  - Response: {total_bookings, pending, confirmed, ...}

GET /admin/services
  - Returns all services
  - Response: [{id, name, description, price, ...}]

GET /admin/psychologists/{id}/schedules
  - Returns schedules for specific psychologist
  - Response: [{id, day_of_week, start_time, end_time, ...}]

POST /admin/psychologists/{id}/schedules
  - Create new schedule
  - Body: {day_of_week, start_time, end_time, slot_duration, is_active}

DELETE /admin/schedules/{id}
  - Delete schedule by ID
```

### Check Endpoint
```bash
# Test from terminal
curl -H "Authorization: Bearer {token}" http://localhost:5000/admin/bookings

# Should return JSON array of bookings or error message
```

---

## Database Integrity Checks

### Check Booking Relationships
```sql
-- Verify foreign keys
SELECT b.id, b.user_id, u.full_name,
       b.schedule_id, s.day_of_week,
       b.service_id, sv.name
FROM bookings b
LEFT JOIN users u ON b.user_id = u.id
LEFT JOIN service_schedules s ON b.schedule_id = s.id
LEFT JOIN services sv ON b.service_id = sv.id
LIMIT 10;
```

### Check Psychologist Users
```sql
SELECT id, username, full_name, role, email
FROM users
WHERE role='psikolog'
LIMIT 10;
```

### Check Schedules
```sql
SELECT ps.id, p.full_name, ps.day_of_week, 
       ps.start_time, ps.end_time, ps.is_active
FROM service_schedules ps
LEFT JOIN users p ON ps.psychologist_id = p.id
LIMIT 10;
```

---

## Frontend Error Handling Features

### Booking Page
- ✅ Loading spinner while fetching
- ✅ Error state with "Coba Lagi" button
- ✅ Console logging of errors
- ✅ Graceful fallback for missing data

### Schedule Page  
- ✅ Empty state when no psychologists
- ✅ Helpful message "Tambahkan psikolog di menu Psikolog"
- ✅ Loading state during fetch
- ✅ Error logging to console

### Psikolog Page
- ✅ Form validation before submit
- ✅ Confirmation dialog before delete
- ✅ Success/error toast notifications
- ✅ Search & filter functionality

---

## Common Issues & Solutions

### Issue: 403 Forbidden
**Cause**: User not admin or token invalid
**Solution**: Logout and login again with admin account

### Issue: 500 Internal Server Error
**Cause**: Database constraint violation or null relationship
**Solution**: Check backend logs, verify database integrity

### Issue: No data displayed but no error
**Cause**: Data is empty or API returns empty array
**Solution**: Check database has data, refresh page, clear cache

### Issue: Form not submitting
**Cause**: Validation error or network issue
**Solution**: Check console for error, verify all required fields filled

---

## Testing Workflow

1. **Create Test Data**
   ```
   - Go to Psikolog page
   - Create new psikolog (e.g., "Dr. Test")
   - Add email, phone, spesialisasi
   - Save
   ```

2. **Verify Schedule Page**
   ```
   - Go to Schedule page
   - Should show psikolog you just created
   - Click psikolog name
   - Try adding schedule
   - Verify validation works (time validation, etc)
   ```

3. **Test Booking Page**
   ```
   - Go to Bookings page
   - Should see loading then either:
     a) List of bookings (if any exist in DB)
     b) Empty table (if no bookings)
   - Not: error state (unless actual error)
   ```

4. **Verify Analytics**
   ```
   - Check Bookings page analytics cards
   - Should show correct counts
   - Filter by status should work
   ```

---

## Next Steps

If issues persist:
1. Check **browser console** (F12) for errors
2. Check **backend terminal** for error logs
3. Check **database** for data integrity
4. Review this guide for specific problem type
5. Contact support with:
   - Screenshot of error
   - Browser console error message
   - Backend error log
   - Steps to reproduce

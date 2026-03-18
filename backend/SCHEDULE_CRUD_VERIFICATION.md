# Schedule CRUD System Verification Guide

## Issues Fixed

### 1. **Missing service_id in Schedule Form**
   - **Problem**: Frontend wasn't sending service_id but backend required it
   - **Solution**: Added service_id field to AdminSchedule.jsx form
   - **Status**: ✅ FIXED

### 2. **User Deletion Error**
   - **Problem**: Couldn't delete users due to ScreeningResult foreign key constraint
   - **Solution**: Added ScreeningResult deletion before user deletion in DELETE endpoint
   - **Status**: ✅ FIXED

### 3. **Duplicate Routes**
   - **Problem**: Two identical GET /admin/schedules endpoints
   - **Solution**: Removed the duplicate endpoint
   - **Status**: ✅ FIXED

### 4. **Error Handling**
   - **Problem**: Insufficient error logging in schedule endpoints
   - **Solution**: Added comprehensive error logging and traceback output
   - **Status**: ✅ IMPROVED

## API Endpoints Summary

### Schedule Management
```
GET     /api/admin/psychologists/<psych_id>/schedules     - Get all schedules for a psychologist
POST    /api/admin/psychologists/<psych_id>/schedules     - Create new schedule
PUT     /api/admin/schedules/<schedule_id>                - Update existing schedule
DELETE  /api/admin/schedules/<schedule_id>                - Delete schedule
GET     /api/admin/schedules                              - Get all schedules
```

### Psychologist Management  
```
GET     /api/auth/users                 - Get all users (filtered by role=psikolog)
POST    /api/auth/users                 - Create new psychologist
PUT     /api/auth/users/<user_id>       - Update psychologist
DELETE  /api/auth/users/<user_id>       - Delete psychologist with all related data
```

## How to Test

### Prerequisites
1. Backend running on http://localhost:5000
2. Frontend running on http://localhost:5173
3. Admin user logged in

### Test Schedule Creation
1. Go to Admin → Jadwal (Schedule)
2. Click "Tambah Jadwal" (Add Schedule)
3. Fill in:
   - **Layanan**: Select a service (required)
   - **Hari**: Select day of week
   - **Jam Mulai**: Select start time
   - **Jam Selesai**: Select end time
   - **Durasi Sesi**: Session duration in minutes
   - **Status Aktif**: Toggle active status
4. Click "Simpan Jadwal" (Save Schedule)
5. Verify schedule appears in the weekly view

### Test Schedule Update
1. Hover over a schedule in the weekly view
2. Click "Edit" button
3. Modify the fields
4. Click "Perbarui Jadwal" (Update Schedule)
5. Verify changes are reflected

### Test Schedule Deletion
1. Hover over a schedule in the weekly view  
2. Click "Hapus" (Delete) button
3. Confirm deletion
4. Verify schedule is removed

### Test Psychologist Deletion
1. Go to Admin → Psikolog (Psychologists)
2. Click "HAPUS" (Delete) on a psychologist card
3. Confirm deletion
4. Verify:
   - Psychologist is removed from list
   - Associated schedules are deleted
   - Associated bookings are deleted
   - System doesn't throw foreign key errors

## Database Schema Verification

### ServiceSchedule Table
```sql
CREATE TABLE service_schedules (
  id VARCHAR(36) PRIMARY KEY,
  psychologist_id VARCHAR(36) NOT NULL FOREIGN KEY(users.id),
  service_id VARCHAR(36) NOT NULL FOREIGN KEY(services.id),
  day_of_week ENUM('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu') DEFAULT NULL,
  specific_date DATE DEFAULT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_slots INT DEFAULT 5,
  slot_duration INT DEFAULT 60,
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Key Fields
- `service_id`: Links schedule to a specific service (REQUIRED)
- `day_of_week`: Recurring schedule day
- `slot_duration`: Session duration in minutes
- `is_active`: Whether schedule is available for bookings

## Common Errors & Solutions

### Error: "Layanan harus dipilih" (Service must be selected)
- **Cause**: No service selected in the form
- **Solution**: Select a service from the dropdown

### Error: "Jam mulai harus lebih kecil dari jam selesai"
- **Cause**: Start time >= End time
- **Solution**: Ensure start time is before end time

### Error: "Durasi sesi minimal 15 menit"
- **Cause**: Session duration is less than 15 minutes
- **Solution**: Set duration to at least 15 minutes

### Error: "Gagal hapus psikolog"
- **Cause**: Foreign key constraints or database issues
- **Solution**: Check error log in backend console for specific error

### Error: "Gagal simpan jadwal"
- **Cause**: Multiple possible causes (service not found, validation error, etc.)
- **Solution**: Check browser console and backend logs for specific error

## Validation Rules

### Create/Update Schedule
- ✅ Service ID: Required
- ✅ Day of week: Can be NULL for specific dates
- ✅ Start time: Required, must be < end_time
- ✅ End time: Required, must be > start_time  
- ✅ Session duration: Minimum 15 minutes
- ✅ Max slots: Optional, default 5
- ✅ Is active: Optional, default true

## Next Steps

1. **Run the test_schedule_crud.py script** to verify database connectivity
2. **Test all CRUD operations** using the browser
3. **Check browser console** for any JavaScript errors
4. **Check backend terminal** for any Python/Flask errors
5. **Verify database** has correct data using MySQL client

## Support

If issues persist:
1. Check backend logs for detailed error messages
2. Verify all database migrations have been applied
3. Ensure services exist in the database
4. Clear browser cache and reload
5. Restart both backend and frontend servers

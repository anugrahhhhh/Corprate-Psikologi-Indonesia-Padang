# ⚡ Quick Start Guide - Screening Answers Feature

## 🎯 What's New?
Psikolog sekarang bisa **lihat detail jawaban lengkap** dari setiap screening klien!

---

## 🚀 Getting Started (5 Minutes)

### Step 1: Ensure Backend is Running
```bash
# Terminal 1 - Backend
cd backend
python run.py
# Should see: "Running on http://127.0.0.1:5000"
```

### Step 2: Start Frontend
```bash
# Terminal 2 - Frontend
cd frontend
npm run dev
# Should see: "VITE ... ready in ... ms"
```

### Step 3: Trigger Database Setup
```bash
# In any browser:
http://localhost:5000/api/auth/db-init

# Should see: "Database schema updated"
```

✅ **You're ready to test!**

---

## 👤 For Users: Submit Screening

1. **Login** sebagai user biasa
2. **Go to** `/screening`
3. **Select** PHQ-9 (atau screening lainnya)
4. **Answer** semua pertanyaan
5. **Submit** dan tunggu hasil

✅ **Jawaban akan tersimpan ke database!**

---

## 🧑‍⚕️ For Psikolog: View Answers

### Option A: Monitoring Risiko
```
1. Login sebagai psikolog
2. Go to /psikolog/monitoring
3. Lihat list screening results
4. Click "expand" untuk lihat detail jawaban
5. Scroll untuk lihat semua jawaban
```

**Features**:
- Filter by risk level
- Search by nama/instrumen
- Color-coded berdasarkan risiko

### Option B: Data Screening (Detailed View)
```
1. Login sebagai psikolog
2. Go to /psikolog/screening-data
3. Lihat tabel semua screening
4. Click "Lihat Detail" untuk modal
5. Scroll untuk lihat jawaban lengkap
```

**Features**:
- Comprehensive table view
- Detail modal dengan 6 info cards
- Export to CSV

---

## 🔍 What You'll See

### Jawaban Detail Include:
```
✅ Question number (Q1, Q2, dll)
✅ Full question text
✅ Answer yang dipilih klien
✅ Score per jawaban
✅ Question number badge
```

### Color Coding:
- 🔴 **High Risk** = Red theme
- 🟠 **Medium Risk** = Orange theme  
- 🟢 **Low Risk** = Green theme

---

## 🛠️ Troubleshooting (2 Minutes)

### Problem: Jawaban tidak tampil
**Solution**: 
- Screening lama tidak punya jawaban (tabel screening_answers baru)
- Submit screening BARU untuk test fitur
- Setelah submit, jawaban akan muncul

### Problem: API error 403
**Solution**:
- Pastikan login dengan akun psikolog
- Bukan akun user biasa atau admin

### Problem: Database not updated
**Solution**:
- Run: `curl http://localhost:5000/api/auth/db-init`
- Tunggu response: "Database schema updated"

---

## 📱 URL Quick Links

**For Psikolog**:
- Dashboard: `http://localhost:3173/psikolog/dashboard`
- Monitoring Risiko: `http://localhost:3173/psikolog/monitoring`
- Data Screening: `http://localhost:3173/psikolog/screening-data`
- Jadwal & Booking: `http://localhost:3173/psikolog/schedule`
- Validasi Artikel: `http://localhost:3173/psikolog/articles`

**For Admin (Testing)**:
- Manajemen User: `http://localhost:3173/admin/users`
- Manajemen Psikolog: `http://localhost:3173/admin/psychologists`

---

## 🧪 Quick Test Scenario (10 Minutes)

```
⏱️ 0-2 min: Submit screening sebagai user
   Go to /screening → Select PHQ-9 → Answer questions → Submit

⏱️ 2-5 min: Login sebagai psikolog
   Log out user → Login dengan psikolog account

⏱️ 5-7 min: Go to /psikolog/monitoring
   Lihat list → Expand hasil screening terbaru
   Verify jawaban detail tampil

⏱️ 7-10 min: Go to /psikolog/screening-data
   Click "Lihat Detail" → Verify modal menampilkan jawaban
   (Optional) Click "Export CSV"
```

---

## 📊 Database Query (For DevOps)

```sql
-- Verify table exists
SELECT * FROM sqlite_master 
WHERE type='table' AND name='screening_answers';

-- Count answers for specific screening
SELECT COUNT(*) FROM screening_answers
WHERE result_id = '{screening_id}';

-- View answers detail
SELECT question_number, question_text, answer_text, answer_value
FROM screening_answers
WHERE result_id = '{screening_id}'
ORDER BY question_number;
```

---

## 🎓 Files to Know

**Backend**:
- `app/models/screening.py` - ScreeningAnswer model
- `app/services/screening_service.py` - Service logic
- `app/routes/screening_routes.py` - API endpoints

**Frontend**:
- `pages/PsikologMonitoring.jsx` - Monitoring component
- `pages/PsikologScreeningData.jsx` - Data screening component
- `components/Sidebar.jsx` - Updated menu

---

## 🎯 Success Criteria

✅ Feature working correctly when:
- User submit screening dengan berbagai jawaban
- Psikolog bisa lihat all jawaban detail
- Color coding sesuai risk level
- Filter & search berfungsi
- No console errors di browser
- No API errors di backend

---

## 📞 Support

**If you encounter issues**:
1. Check TESTING_CHECKLIST.md for detailed steps
2. Check IMPLEMENTATION_SUMMARY.md untuk technical details
3. Check browser console (F12) untuk JavaScript errors
4. Check backend logs untuk API errors
5. Run: `curl http://localhost:5000/api/auth/db-init` untuk reset DB

---

## 🎉 Done!

**You're all set to test the screening answers feature!**

**Next**: Follow the test scenario above and refer to TESTING_CHECKLIST.md for sign-off.

---

**Last Updated**: Feb 23, 2026
**Status**: ✅ Ready for Testing
**Estimated Setup Time**: 5 minutes
**Estimated Test Time**: 10 minutes

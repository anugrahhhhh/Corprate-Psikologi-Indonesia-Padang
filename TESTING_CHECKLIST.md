# 🧪 Testing Checklist - Screening Answers Feature

## ✅ Completed Setup
- [x] Backend: ScreeningAnswer model created
- [x] Backend: submit_assessment_result() updated to save answers
- [x] Backend: get_all_assessment_results() updated to return answers
- [x] Backend: /psikolog/screenings/results endpoint ready
- [x] Frontend: PsikologMonitoring component enhanced
- [x] Frontend: PsikologScreeningData component enhanced
- [x] Database: screening_answers table created via db.create_all()

## 🧪 Testing Flow

### 1️⃣ User Submit Screening (Create Test Data)

**Skenario**: Klien submit PHQ-9 screening dengan jawaban

**Steps**:
```
1. Login sebagai user biasa
2. Go to /screening
3. Pilih PHQ-9 screening
4. Jawab 9 pertanyaan dengan berbagai score (0-3 per pertanyaan)
5. Submit
6. Tunggu score + kategori ditampilkan
```

**Expected Result**:
- ✅ Screening berhasil submit
- ✅ Score & kategori risk tampil
- ✅ Jawaban tersimpan ke database (screening_answers table)

---

### 2️⃣ Psikolog View Monitoring (Expandable)

**Skenario**: Psikolog melihat monitoring risiko dengan detail jawaban

**Steps**:
```
1. Login sebagai psikolog
2. Go to /psikolog/monitoring
3. Lihat list screening results (harus ada minimal 1 dari step 1)
4. Klik "expand" pada salah satu hasil screening
5. Lihat detail yang muncul
```

**Expected Result** ✅:
- [x] Lihat 4 info cards: Tanggal, Waktu, Status, Skor
- [x] Lihat Informasi Screening: Nama klien, Instrumen, ID
- [x] Lihat Jawaban Detail section
- [x] Masing-masing jawaban menampilkan:
  - Q{number}
  - Question text
  - Answer text
  - Score badge

**If jawaban tidak tampil**:
- ❌ Detail jawaban tidak tersedia
- Ini normal untuk screening lama (sebelum fitur ini diimplementasi)
- Test dengan screening baru dari step 1

---

### 3️⃣ Psikolog View Data Screening (Modal)

**Skenario**: Psikolog lihat detail screening lengkap di modal

**Steps**:
```
1. Login sebagai psikolog
2. Go to /psikolog/screening-data
3. Lihat tabel screening results
4. Klik tombol "Lihat Detail" pada salah satu screening
5. Modal terbuka dengan detail lengkap
```

**Expected Result** ✅:
- [x] Modal menampilkan 6 info cards (Klien, Instrumen, Skor, dll)
- [x] Jawaban Detail section dengan list jawaban
- [x] Setiap jawaban show: Pertanyaan, Answer text, Score
- [x] Scrollable list jika banyak pertanyaan
- [x] Hover effect pada jawaban cards

---

### 4️⃣ Test Risk Level Filtering

**Skenario**: Filter dan lihat jawaban per risk level

**Steps**:
```
1. Di /psikolog/monitoring
2. Use dropdown "Semua Level Risiko"
3. Pilih "Risiko Tinggi"
4. Lihat hanya screening dengan kategori tinggi
5. Expand dan lihat jawaban mereka
```

**Expected Result** ✅:
- [x] Hanya screening high-risk tampil
- [x] Color scheme berubah ke merah (rose)
- [x] Jawaban menampilkan dengan color sesuai risk

---

### 5️⃣ Test Search Feature

**Skenario**: Cari screening berdasarkan nama/tipe

**Steps**:
```
1. Di /psikolog/monitoring
2. Type nama klien di search box
3. List filter sesuai search term
4. Expand dan verify jawaban tampil
```

**Expected Result** ✅:
- [x] List filter by nama klien
- [x] Jawaban still menampilkan dengan benar

---

### 6️⃣ Test CSV Export (Optional)

**Skenario**: Export data screening ke CSV

**Steps**:
```
1. Di /psikolog/screening-data
2. Klik tombol "Export CSV"
3. File download
4. Open dengan Excel/Sheets
```

**Expected Result** ✅:
- [x] File download dengan format: screening-data-{date}.csv
- [x] Include: Nama, Instrumen, Skor, Kategori, Tanggal
- [x] Semua results yang di-filter include

---

## 📊 Database Verification

### Check Tables via SQL
```sql
-- Check screening_answers table exists
SELECT * FROM sqlite_master WHERE type='table' AND name='screening_answers';

-- Check answers untuk specific screening
SELECT * FROM screening_answers 
WHERE result_id = '{screening_result_id}';

-- Sample output:
-- id | result_id | question_number | question_text | answer_value | answer_text | created_at
```

---

## 🚨 Troubleshooting

### Issue: Jawaban tidak tampil di detail

**Possible Causes**:
1. ❌ Screening submit sebelum fitur ini live
   - **Fix**: Submit screening baru dengan fitur ini active
   
2. ❌ API endpoint error
   - **Fix**: Check backend logs untuk error messages
   - Command: `curl http://localhost:5000/api/psikolog/screenings/results`
   
3. ❌ Frontend render error
   - **Fix**: Open browser DevTools (F12) → Console
   - Check untuk error messages

### Issue: Database migration failed

**Fix**:
```
1. Di backend directory
2. Run: curl http://localhost:5000/api/auth/db-init
3. Should return: "Database schema updated"
```

---

## ✅ Sign-off Checklist

Setelah semua testing selesai, checklist ini:

- [ ] Test 1: User submit screening ✅
- [ ] Test 2: Psikolog lihat monitoring expandable ✅
- [ ] Test 3: Psikolog lihat modal detail ✅
- [ ] Test 4: Risk level filtering works ✅
- [ ] Test 5: Search feature works ✅
- [ ] Test 6: (Optional) CSV export works ✅
- [ ] Database verified (screening_answers table exists) ✅
- [ ] No console errors in browser ✅
- [ ] Jawaban detail tampil untuk semua screening baru ✅

---

## 📝 Notes

**Catatan Penting**:
1. Screening yang submit SEBELUM update ini tidak memiliki jawaban detail
   - Ini normal karena tabel screening_answers baru
   - User perlu re-submit untuk record jawaban baru
   
2. Sistem support "unlimited" jawaban (no hard limit)
   - Bisa handle PHQ-9 (9Q), GAD-7 (7Q), ISI (7Q), dst
   
3. Color coding automatic berdasarkan kategori risiko:
   - 🔴 High Risk = Red (rose)
   - 🟠 Medium Risk = Orange (amber)
   - 🟢 Low Risk = Green (emerald)

---

**Ready untuk testing! Let's go! 🚀**

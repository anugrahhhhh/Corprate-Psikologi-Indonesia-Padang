# 📋 Screening Answers Feature - Setup & Testing Guide

## ✅ Status
Database schema sudah di-update dengan endpoint: `GET /api/auth/db-init`

## 🔧 Setup Screening Answers Feature

### Step 1: Verify Database Tables
Database tables sudah di-create otomatis melalui:
- `screening_results` (existing)
- `screening_answers` (NEW - untuk menyimpan jawaban detail)

### Step 2: Test Feature

#### Option A: Via Postman/API Client

**1. Login & Get Token**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin"
}
```
Save `access_token` dari response.

**2. Get Screening Instruments**
```
GET http://localhost:5000/api/screening/instruments
Authorization: Bearer {access_token}
```

Response example:
```json
[
  {
    "code": "phq9",
    "title": "PHQ-9 (Patient Health Questionnaire-9)",
    "description": "...",
    "question_count": 9
  }
]
```

**3. Submit Assessment (WITH ANSWERS)**
```
POST http://localhost:5000/api/screening/submit
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "instrument_code": "phq9",
  "answers": [0, 1, 2, 1, 0, 2, 3, 1, 0]
}
```

Response akan include:
- `total_score`: Skor total
- `category`: Kategori risiko (Low/Medium/High)

**Jawaban akan otomatis tersimpan ke tabel screening_answers dengan:**
- Question number
- Question text
- Answer value (score)
- Answer text (pilihan jawaban)

**4. Verify Psikolog Bisa Lihat Detail**

Via Frontend:
1. Login sebagai psikolog
2. Buka `/psikolog/monitoring`
3. Klik expand pada screening result
4. Detail jawaban akan muncul (jika ada)

Via API:
```
GET http://localhost:5000/api/psikolog/screenings/results
Authorization: Bearer {psikolog_token}
```

Response akan include jawaban detail:
```json
{
  "id": "...",
  "user_name": "Fatih",
  "screening_title": "PHQ-9",
  "total_score": 14,
  "category_result": "Sedang",
  "answers": [
    {
      "question_number": 1,
      "question": "Dalam dua minggu terakhir...",
      "answer": "Hampir setiap hari",
      "score": 3
    },
    {
      "question_number": 2,
      "question": "Merasa putus asa atau pesimis...",
      "answer": "Beberapa hari",
      "score": 1
    }
  ]
}
```

## 📊 Database Schema

### screening_results
```
id (PK)
user_id (FK)
screening_id
total_score
category_result
created_at
```

### screening_answers (NEW)
```
id (PK)
result_id (FK) → screening_results.id
question_number (1-based)
question_text
answer_value (score)
answer_text (pilihan jawaban)
created_at
```

## 🎯 Features

✅ **Backend:**
- Model `ScreeningAnswer` untuk menyimpan jawaban detail
- Updated `submit_assessment_result()` - simpan jawaban individual
- Updated `get_all_assessment_results()` - return jawaban detail
- New endpoint: `GET /psikolog/screenings/results` - hanya untuk psikolog

✅ **Frontend:**
- PsikologMonitoring - expandable detail dengan jawaban
- PsikologScreeningData - modal detail dengan jawaban lengkap
- Color-coded answers sesuai risk level
- Scrollable list untuk banyak pertanyaan

## 🔐 Access Control

✅ **Psikolog dapat:**
- Lihat semua screening results (user mana saja)
- Lihat detail jawaban setiap screening
- Filter by risk level
- Export data screening

❌ **Psikolog TIDAK dapat:**
- Manage user sistem
- Manage chatbot
- Edit screening instruments

## ⚠️ Known Limitations

1. **Existing Screenings**: Screening yang sudah submit sebelum update ini tidak memiliki jawaban detail
   - Solution: User perlu re-submit screening untuk record jawaban
   
2. **Answers Storage**: Sistem hanya simpan jawaban numerik + pilihan text
   - Detail reasoning/explanation: Bisa ditambah di field `answer_text` jika perlu

## 📝 Next Steps

1. ✅ Database schema updated
2. ✅ Backend endpoints ready
3. ✅ Frontend components ready
4. 📌 TODO: Test dengan real screening submissions
5. 📌 TODO: Verify psikolog bisa lihat semua detail
6. 📌 TODO: Performance test dengan banyak screenings

## 🧪 Manual Testing Checklist

- [ ] Submit screening dari user dengan answers
- [ ] Verify jawaban tersimpan di `screening_answers` table
- [ ] Login sebagai psikolog
- [ ] Akses `/psikolog/monitoring` - expand detail
- [ ] Verify jawaban tampil dengan benar
- [ ] Akses `/psikolog/screening-data` - klik "Lihat Detail"
- [ ] Verify modal menampilkan jawaban lengkap
- [ ] Filter by risk level
- [ ] Export CSV data

---

**Setup selesai! Silakan test feature dengan real screening submissions.** 🎯

# Wireframes & Layout Specifications

## Page Hierarchy & Navigation Map

```
┌─ Landing Page (/)
├─ Auth Pages
│  ├─ /login
│  ├─ /register
│  ├─ /forgot-password
│  ├─ /reset-password
│  └─ /admin/login, /psikolog/login
│
└─ User Dashboard (/dashboard) [Protected: role=user]
   ├─ /chat [Sidebar: Chat Konsultasi]
   ├─ /screening [From Screening Results]
   ├─ /booking [Sidebar: Booking Psikolog]
   ├─ /profile [Settings]
   ├─ /articles [Sidebar: Artikel Edukasi]
   └─ Tabs within Dashboard:
      ├─ Hasil Screening
      └─ Riwayat Booking
```

---

## 1. LANDING PAGE (/landing)

### Sections (Top to Bottom)

#### Hero Section
```
┌─────────────────────────────────────────────────┐
│                   NAVBAR                        │
│     Logo    [Menu Items]    [Login] [Register]  │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│                  HERO SECTION                   │
│                                                 │
│  Heading: "Konsultasi Kesehatan Mental"        │
│  Subheading: "Didukung AI & Psikolog Profesional"
│                                                 │
│  [Blue CTA Button: Mulai Konsultasi Gratis]    │
│                                                 │
│  [Hero Image: Illustration of wellness]        │
│                                                 │
└─────────────────────────────────────────────────┘
```

#### 3-Column Feature Section
```
┌─────────────────────────────────────────────────┐
│           HOW IT WORKS                          │
├─────────┬─────────┬─────────────────────────────┤
│         │         │                             │
│  Card1  │  Card2  │  Card3                      │
│ Chat AI │Screen   │ Connect with                │
│         │Yourself │ Psychologist                │
│         │         │                             │
│  Icon   │  Icon   │  Icon                       │
│  Text   │  Text   │  Text                       │
│         │         │                             │
└─────────┴─────────┴─────────────────────────────┘
```

#### Testimonials Section
```
┌─────────────────────────────────────────────────┐
│     APA KATA PENGGUNA KAMI?                    │
├─────────┬─────────┬──────────────────────────────┤
│         │         │                              │
│ Avatar  │ Avatar  │ Avatar                       │
│ Name    │ Name    │ Name                         │
│ Quote   │ Quote   │ Quote                        │
│ Rating  │ Rating  │ Rating                       │
│         │         │                              │
└─────────┴─────────┴──────────────────────────────┘
```

#### FAQ Section (Accordion)
```
┌─────────────────────────────────────────────────┐
│        PERTANYAAN UMUM                          │
├─────────────────────────────────────────────────┤
│ ▼ Apa itu platform CPI?                        │
│   [Content visible]                            │
│ ► Apakah data saya aman?                       │
│ ► Bagaimana cara booking?                      │
│ ► Apakah ada jaminan uang kembali?             │
└─────────────────────────────────────────────────┘
```

#### Footer
```
┌─────────────────────────────────────────────────┐
│  Logo    |  Product  |  About   |  Contact      │
│          |  Chat     |  Team    |  Email        │
│          |  Screening|  Blog    |  WhatsApp     │
│          |  Booking  |  Career  |  Phone        │
│                                                 │
│  Copyright 2026 CPI. All rights reserved.      │
└─────────────────────────────────────────────────┘
```

---

## 2. LOGIN PAGE (/login)

### Layout: Centered Card

```
┌─────────────────────────────────────────┐
│                                          │
│        ┌──────────────────────┐         │
│        │  [CPI Logo]          │         │
│        │                      │         │
│        │  Selamat Datang      │         │
│        │  Kembali             │         │
│        │                      │         │
│        │  Email               │         │
│        │  [Input field]       │         │
│        │                      │         │
│        │  Password            │         │
│        │  [Input field]       │         │
│        │  [Lupa Password?]    │         │
│        │                      │         │
│        │  [LOGIN - Blue Button]         │
│        │                      │         │
│        │  Atau lanjutkan dengan:        │
│        │  [Google] [Apple]    │         │
│        │                      │         │
│        │  Belum punya akun?   │         │
│        │  [Daftar di sini]    │         │
│        │                      │         │
│        └──────────────────────┘         │
│                                          │
└─────────────────────────────────────────┘
```

### Key Components:
- **Card**: White, rounded-3xl, shadow-xl
- **Logo**: 48px centered
- **Input Fields**: Full width, sky-50 background
- **Buttons**: Full width, sky-blue primary
- **Links**: Underlined on hover
- **Social Login**: Small icons in row

---

## 3. USER DASHBOARD (/dashboard)

### Full Layout: Sidebar + Main

```
┌───────────────────────────────────────────────────┐
│              NAVBAR (Fixed Top)                   │
│  [Menu] CPI        [Search] [Notifications]      │
└───────────────────────────────────────────────────┘
┌─────────────────┬───────────────────────────────┐
│   SIDEBAR       │        MAIN CONTENT            │
│   (320px)       │                                │
│                 │  ┌────────────────────────────┐│
│  Home ●         │  │  Dashboard Saya            ││
│  Chat ○         │  │  Selamat datang, Budi     ││
│  Result ○       │  │              [Settings]    ││
│  Booking ○      │  └────────────────────────────┘│
│  Articles ○     │                                │
│  History ○      │  MENU GRID (1-2 columns)     │
│  Settings ○     │  ┌──────────┬──────────┐     │
│                 │  │ Chat     │ Screening│     │
│  [Logout]       │  │ Icon     │ Icon     │     │
│                 │  │ Title    │ Title    │     │
│                 │  │ Badge    │ Badge:3  │     │
│                 │  └──────────┴──────────┘     │
│                 │  ┌──────────┬──────────┐     │
│                 │  │ Booking  │ History  │     │
│                 │  │ Icon     │ Icon     │     │
│                 │  │ Title    │ Title    │     │
│                 │  │          │ Badge:2  │     │
│                 │  └──────────┴──────────┘     │
│                 │                                │
│                 │  TABS (when content shown)    │
│                 │  [Screening Results] [Histor] │
│                 │                                │
│                 │  ┌────────────────────────────┐│
│                 │  │ Tab content               ││
│                 │  │ - List of items           ││
│                 │  │ - Expandable cards        ││
│                 │  │ - Action buttons          ││
│                 │  └────────────────────────────┘│
│                 │                                │
└─────────────────┴───────────────────────────────┘
```

### Menu Card Design (Detailed)

```
┌──────────────────────────────────────┐
│ ┌──────────────────────────────┐    │
│ │ [Blue Circle Icon]  [Badge:3]│    │
│ │                              │    │
│ │ Chat Konsultasi Awal        │    │
│ │ Berbincang dengan AI kami    │    │
│ │                      [→]     │    │
│ │ (hover: lift up, shadow)     │    │
│ └──────────────────────────────┘    │
└──────────────────────────────────────┘
```

### Screening Results Tab Content

```
Tab: Hasil Screening

┌─────────────────────────────────────┐
│ Screening Name       Date      Edit │
│ ─────────────────────────────────── │
│                                     │
│ ┌─────────────────────────────────┐│
│ │ Title: Depression Assessment    ││
│ │                                 ││
│ │ Score: 62/100  [Progress Bar]   ││
│ │                                 ││
│ │ Category: [Yellow Card]         ││
│ │           Depresi Sedang        ││
│ │                                 ││
│ │ Insight:                        ││
│ │ "Hasil Anda menunjukkan..."     ││
│ │                                 ││
│ │ [View Full Report] [PDF Export] ││
│ └─────────────────────────────────┘│
│                                     │
│ ┌─────────────────────────────────┐│
│ │ [Another screening result]      ││
│ └─────────────────────────────────┘│
│                                     │
└─────────────────────────────────────┘
```

### Booking History Tab Content

```
Tab: Riwayat Booking

┌─────────────────────────────────────┐
│ Status Filter: [All] [Paid] [Pending]
│ ─────────────────────────────────────
│
│ ┌─────────────────────────────────┐│
│ │ Session Name: Sesi Individual   ││
│ │ Date: 15 Mar 2026 | 10:00-11:00││
│ │ Psikolog: Dr. Andi Pratama      ││
│ │ Status: [Green Badge] PAID      ││
│ │ Price: Rp 300.000               ││
│ │ [Reschedule] [Cancel] [Rate]    ││
│ └─────────────────────────────────┘│
│
│ ┌─────────────────────────────────┐│
│ │ [Another booking]               ││
│ │ Status: [Yellow] PENDING PAYMENT││
│ └─────────────────────────────────┘│
│
└─────────────────────────────────────┘
```

---

## 4. CHAT PAGE (/chat)

### Layout: Sidebar + Chat Area + Quick Menu

```
┌──────────────────────────────────────────────────────┐
│              NAVBAR                                  │
│ ← Home  [Chat Mode - Blue Badge]  [Settings] [Info]  │
└──────────────────────────────────────────────────────┘
┌─────────────────┬───────────────────────────────────┐
│  SIDEBAR        │         CHAT AREA                  │
│  (Collapsed/    │                                    │
│   Expand)       │  ┌─────────────────────────────┐  │
│                 │  │ [Bot Message]               │  │
│  Quick Links:   │  │ Halo! Ada yang bisa...      │  │
│  - Home         │  └─────────────────────────────┘  │
│  - Dashboard    │                                    │
│  - Profile      │  ┌──────────────┐                 │
│                 │  │ [User Message]                │
│  Resources:     │  │ Saya cemas    │                │
│  - Tips         │  └──────────────┘                │
│  - Articles     │                                    │
│  - FAQ          │  ┌─────────────────────────────┐  │
│                 │  │ [Bot Response]              │  │
│                 │  │ [Empathy message]           │  │
│                 │  └─────────────────────────────┘  │
│                 │                                    │
│                 │  SCREENING OFFER STATE           │
│                 │  ┌─────────────────────────────┐  │
│                 │  │ Apakah Anda ingin screening?│  │
│                 │  │                             │  │
│                 │  │ [Green Button]    [Red Btn] │  │
│                 │  │ Ya, Saya Mau   Tidak, Tks  │  │
│                 │  └─────────────────────────────┘  │
│                 │                                    │
│                 │  INPUT AREA (Fixed Bottom)       │
│                 │  ┌─────────────────────────────┐  │
│                 │  │ [Text input]         [Send] │  │
│                 │  └─────────────────────────────┘  │
│                 │                                    │
└─────────────────┴───────────────────────────────────┘
```

### Message Bubble Design

**Bot Message**:
```
┌──────────────────────────────┐
│ [Bot Avatar]                 │
│                              │
│ Message bubble               │
│ Sky 100 background          │
│ Dark text                    │
│ Rounded corners             │
│ Timestamp below             │
└──────────────────────────────┘
```

**User Message**:
```
┌──────────────────────────────┐
│                  [User Avatar]│
│                              │
│           Message bubble      │
│           Sky Blue background│
│           White text         │
│           Right-aligned      │
│           Timestamp below    │
└──────────────────────────────┘
```

### Chat State Indicators

**Normal Chat Mode**:
```
Header shows: [Blue dot] Chat Mode
Input enabled, send button active
```

**Offering Screening Mode**:
```
Header shows: [Yellow dot] Screening Offer Mode
Chat bubbles show offer
Action buttons instead of input:
  [Green: Ya, Saya Mau]
  [Red: Tidak, Terima Kasih]
```

**Screening In Progress Mode**:
```
Header shows: [Orange dot] Screening Mode
Message: "Anda sedang melakukan screening"
Button: [Orange] Buka Screening
Input disabled, gray background
```

---

## 5. SCREENING PAGE (/screening)

### Layout: Header + Progress + Question + Navigation

```
┌──────────────────────────────────────┐
│              NAVBAR                  │
│ ← Back    Screening Assessment       │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│  Progress Bar                        │
│  ████████░░░░░░░░░░░░  40% (8 / 20) │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│                                      │
│  SCREENING QUESTION CARD             │
│                                      │
│  Question Number: 8 / 20            │
│  Category: Sleep & Energy            │
│                                      │
│  ┌──────────────────────────────┐   │
│  │ Dalam seminggu terakhir,     │   │
│  │ seberapa sering Anda merasa  │   │
│  │ lelah atau kekurangan energi?│   │
│  └──────────────────────────────┘   │
│                                      │
│  Response Options (Radio):           │
│  ○ Tidak pernah (Skor: 0)           │
│  ○ Jarang (Skor: 1)                 │
│  ○ Kadang-kadang (Skor: 2) [SELECTED]
│  ○ Sering (Skor: 3)                 │
│  ○ Selalu (Skor: 4)                 │
│                                      │
├──────────────────────────────────────┤
│  Navigation:                         │
│  [Previous] [Next ─→]                │
│                                      │
│  Or: [Save & Exit]  [Cancel]        │
│                                      │
└──────────────────────────────────────┘
```

### Results Page Layout

```
┌──────────────────────────────────────┐
│  ✓ Screening Selesai!               │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│                                      │
│  HASIL SCREENING ANDA               │
│                                      │
│  Assessment: Depression Screening    │
│  Date: 22 Feb 2026                  │
│                                      │
│  ┌──────────────────────────────┐   │
│  │ Total Score: 62 / 100        │   │
│  │ ████████████░░░░░░░░░ 62%   │   │
│  └──────────────────────────────┘   │
│                                      │
│  ┌──────────────────────────────┐   │
│  │ KATEGORI: Depresi Sedang     │   │
│  │ [Yellow-Orange Card]         │   │
│  │                              │   │
│  │ Insight:                     │   │
│  │ Hasil screening Anda         │   │
│  │ menunjukkan gejala-gejala    │   │
│  │ yang sedang. Disarankan      │   │
│  │ untuk berkonsultasi dengan   │   │
│  │ psikolog profesional.        │   │
│  └──────────────────────────────┘   │
│                                      │
│  Rekomendasi:                        │
│  ☑ Konsultasi dengan psikolog       │
│  ☑ Pembacaan artikel terkait        │
│  ☑ Self-help resources              │
│                                      │
│  ┌──────────────────────────────┐   │
│  │ [Blue] Book Konsultasi       │   │
│  │ [Secondary] Save as PDF      │   │
│  │ [Secondary] Kembali ke Chat  │   │
│  └──────────────────────────────┘   │
│                                      │
└──────────────────────────────────────┘
```

---

## 6. BOOKING PAGE (/booking)

### Layout: 3-Step Form

```
Step Indicator:
[1. Service] → [2. Schedule] → [3. Confirm]

┌─────────────────────────────────────────┐
│  STEP 1: PILIH LAYANAN                  │
│                                         │
│  ┌───────────────┬───────────────┐     │
│  │ Service Card  │ Service Card  │     │
│  │ ┌───────────┐ │ ┌───────────┐ │     │
│  │ │ Icon      │ │ │ Icon      │ │     │
│  │ │ Title     │ │ │ Title     │ │     │
│  │ │ Duration  │ │ │ Duration  │ │     │
│  │ │ Price     │ │ │ Price     │ │     │
│  │ │ [Select]  │ │ │ [Selected]│ │     │
│  │ └───────────┘ │ │ ✓         │ │     │
│  │               │ │           │ │     │
│  │ (Hover effect)│ │           │ │     │
│  └───────────────┴───────────────┘     │
│                                         │
│  [Next →]                              │
└─────────────────────────────────────────┘

STEP 2: PILIH PSIKOLOG & JADWAL

┌─────────────────────────────────────────┐
│  Psychologist Selection                 │
│                                         │
│  ┌──────────────────────────────┐      │
│  │ [Photo] Dr. Andi Pratama     │ ✓    │
│  │ Spesialis: Depresi, Kecemasan│      │
│  │ Pengalaman: 10 tahun         │      │
│  │ Rating: ⭐⭐⭐⭐⭐ (4.8/5)      │      │
│  │ [View Profile]               │      │
│  └──────────────────────────────┘      │
│                                         │
│  Schedule Selection                    │
│  ┌──────────────────────────────┐      │
│  │ Pilih Tanggal:              │      │
│  │ [Calendar picker widget]    │      │
│  │                              │      │
│  │ Pilih Waktu:                │      │
│  │ ○ 09:00 - 10:00            │      │
│  │ ○ 10:00 - 11:00 [Selected] │      │
│  │ ○ 14:00 - 15:00            │      │
│  │ ○ 15:00 - 16:00            │      │
│  └──────────────────────────────┘      │
│                                         │
│  [Previous] [Next →]                   │
└─────────────────────────────────────────┘

STEP 3: KONFIRMASI & PEMBAYARAN

┌─────────────────────────────────────────┐
│  RINGKASAN BOOKING                      │
│                                         │
│  Service: Sesi Individual (60 menit)   │
│  Psikolog: Dr. Andi Pratama             │
│  Tanggal: 15 Mar 2026                  │
│  Waktu: 10:00 - 11:00                   │
│  Lokasi: Online via Zoom               │
│                                         │
│  ─────────────────────────────────────  │
│  Subtotal: Rp 300.000                  │
│  Pajak: Rp 30.000                      │
│  ─────────────────────────────────────  │
│  TOTAL: Rp 330.000                     │
│                                         │
│  Metode Pembayaran:                    │
│  ○ Transfer Bank                       │
│  ○ Credit Card [Selected]              │
│  ○ e-Wallet                            │
│                                         │
│  ┌──────────────────────────────┐      │
│  │ [Blue] Lanjut Pembayaran     │      │
│  │ [Secondary] Batalkan         │      │
│  └──────────────────────────────┘      │
│                                         │
│  Terms: ☑ Saya setuju dengan Terms     │
│                                         │
└─────────────────────────────────────────┘
```

---

## 7. PROFILE PAGE (/profile)

### Layout: Tabs

```
┌──────────────────────────────────────┐
│         Pengaturan Profil             │
│ [Profil] [Keamanan] [Notifikasi] [Delete]
├──────────────────────────────────────┤
│                                      │
│  TAB: Profil                         │
│  ┌──────────────────────────────┐   │
│  │ Foto Profil                  │   │
│  │ [Avatar 120x120]             │   │
│  │ [Ganti Foto]                 │   │
│  │                              │   │
│  │ Nama Lengkap:                │   │
│  │ [Budi Santoso]               │   │
│  │                              │   │
│  │ Email:                       │   │
│  │ [budi@email.com]             │   │
│  │                              │   │
│  │ Nomor Telepon:               │   │
│  │ [+62 812 3456 7890]          │   │
│  │                              │   │
│  │ [Simpan Perubahan]           │   │
│  │ [Batal]                      │   │
│  └──────────────────────────────┘   │
│                                      │
│  TAB: Keamanan                       │
│  ┌──────────────────────────────┐   │
│  │ Password Saat Ini:           │   │
│  │ [Hidden input]               │   │
│  │                              │   │
│  │ Password Baru:               │   │
│  │ [Password input]             │   │
│  │ (Strength: Medium)           │   │
│  │                              │   │
│  │ Konfirmasi Password:         │   │
│  │ [Password input]             │   │
│  │                              │   │
│  │ [Ubah Password]              │   │
│  │                              │   │
│  │ Two-Factor Authentication:   │   │
│  │ Status: Not Enabled          │   │
│  │ [Enable 2FA]                 │   │
│  └──────────────────────────────┘   │
│                                      │
└──────────────────────────────────────┘
```

---

## 8. ARTICLES PAGE (/articles)

### Layout: Grid + Sidebar

```
┌──────────────────────────────────────────────┐
│         Artikel Edukasi Kesehatan Mental     │
│  Filter: [All] [Stress] [Anxiety] [Sleep]   │
├─────────────────────┬──────────────────────┤
│  SIDEBAR            │   ARTICLES GRID      │
│                     │                      │
│  Categories:        │  ┌────────┬────────┐ │
│  ► All (45)        │  │Article │Article │ │
│  ► Stress (12)     │  │Card    │Card    │ │
│  ► Anxiety (15)    │  │        │        │ │
│  ► Sleep (10)      │  │[Image] │[Image] │ │
│  ► Depression (8)  │  │Title   │Title   │ │
│                     │  │Desc    │Desc    │ │
│  Trending:          │  │Date    │Date    │ │
│  • Article 1        │  │[Read→] │[Read→] │ │
│  • Article 2        │  │        │        │ │
│  • Article 3        │  └────────┴────────┘ │
│                     │                      │
│  Recent Comments:   │  ┌────────┬────────┐ │
│  "Great article..."│  │Article │Article │ │
│  "Very helpful..."  │  │Card    │Card    │ │
│                     │  └────────┴────────┘ │
│                     │                      │
│                     │  [Load More]        │
│                     │                      │
└─────────────────────┴──────────────────────┘
```

---

## Mobile Responsive Variations

### Dashboard on Mobile (320px)

```
┌─────────────────────────┐
│ ☰ Dashboard      ⚙️     │ ← Collapsed sidebar
├─────────────────────────┤
│                          │
│ Selamat datang, Budi    │
│ [Settings ─→]           │
│                          │
│ ┌──────────────────────┐ │
│ │ Chat Konsultasi     │ │ ← Full width cards
│ │ [Icon]              │ │
│ │ Berbincang dengan.. │ │
│ └──────────────────────┘ │
│                          │
│ ┌──────────────────────┐ │
│ │ Hasil Screening     │ │
│ │ [Icon]     [Badge]  │ │
│ └──────────────────────┘ │
│                          │
│ ┌──────────────────────┐ │
│ │ Booking Psikolog    │ │
│ │ [Icon]              │ │
│ └──────────────────────┘ │
│                          │
│ ┌──────────────────────┐ │
│ │ Riwayat Booking     │ │
│ │ [Icon]     [Badge]  │ │
│ └──────────────────────┘ │
│                          │
└─────────────────────────┘
```

### Chat on Mobile

```
┌─────────────────────────┐
│ ← Chat    [Settings]    │ ← Minimalist header
├─────────────────────────┤
│                          │
│ [Bot message]           │
│ Full width bubble       │
│                          │
│         [User message]  │
│         Full width      │
│                          │
│ [Screening offer]       │
│ ┌────────────────────┐  │
│ │ [Green Btn - Full] │  │
│ │ [Red Btn - Full]   │  │
│ └────────────────────┘  │
│                          │
├─────────────────────────┤
│ [Input] [Send]          │ ← Fixed bottom
└─────────────────────────┘
```

---

## Animation & Transition Specifications

### Page Load
```
Duration: 300ms
Direction: Fade in + scale (0.98 → 1)
Timing: ease-out
```

### Button Interaction
```
On Hover:
- Scale: 1 → 1.02
- Shadow: normal → elevated
- Duration: 150ms

On Click:
- Scale: 1.02 → 0.95
- Duration: 50ms
- Followed by normal scale return
```

### Modal/Overlay
```
Fade in: opacity 0 → 1 (300ms, ease-out)
Scale: 0.95 → 1 (300ms, ease-out)
Fade out: opacity 1 → 0 (200ms, ease-in)
```

### Message Appear
```
Chat bubbles:
- Slide in from bottom: translateY(20px) → 0
- Fade in: opacity 0 → 1
- Duration: 200ms
- Stagger: 50ms between messages
```

### Loading Spinner
```
Rotation: 360deg per 1.5s (infinite)
Timing: linear
Dots animation: bounce with 100ms delay between
```

---

## Summary Table

| Page | Layout Type | Key Features | Mobile Layout |
|------|------------|--------------|---------------|
| Landing | Full width | Hero, Features, FAQ | Stacked sections |
| Login | Card centered | Form, OAuth, Links | Full screen card |
| Dashboard | Sidebar + Main | Menu grid, tabs | Collapsed sidebar |
| Chat | Sidebar + Chat | Messages, offer buttons | Full chat width |
| Screening | Full width | Progress, Q&A | Simplified nav |
| Booking | Full width | 3-step form | Single column |
| Profile | Tab interface | Form sections | Collapsed tabs |
| Articles | Sidebar + Grid | Article cards, filters | Sidebar hidden |

---

This comprehensive wireframe guide ensures consistent UI/UX across all pages while maintaining brand identity and user experience standards.

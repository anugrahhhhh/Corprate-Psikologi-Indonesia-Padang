# UX Design System - Mental Health Support Platform

## Platform Philosophy

**Corporate Psikologi Indonesia (CPI)** adalah layanan digital untuk:
- ✅ Edukasi kesehatan mental (informatif, suportif)
- ✅ Triase awal melalui chatbot AI
- ✅ Screening terstruktur (kategori kondisi, bukan diagnosis)
- ✅ Koneksi dengan psikolog profesional
- ❌ **BUKAN**: Platform diagnosis medis
- ❌ **BUKAN**: Pengganti konsultasi langsung

**Ethical Core**: Keputusan klinis tetap di tangan psikolog profesional.

---

## Brand Identity

### Core Values
1. **Empati** - Memahami dan menghargai setiap pengguna
2. **Kepercayaan** - Transparan, aman, terverifikasi
3. **Aksesibilitas** - Mudah diakses oleh semua orang
4. **Profesionalisme** - Didukung oleh psikolog berpengalaman
5. **Edukasi** - Memberikan pengetahuan, bukan diagnosis

### Tone of Voice
- 🎯 **Hangat & Empati**: Tidak clinical, tidak clinical jargon yang membingungkan
- 🎯 **Supportive**: Mendukung dan memvalidasi perasaan pengguna
- 🎯 **Non-judgmental**: Tanpa menghakimi
- 🎯 **Clear & Simple**: Bahasa sederhana, mudah dipahami
- 🎯 **Hopeful**: Memberikan harapan dan rasa bahwa ada jalan keluar

### Example Messaging

❌ **Jangan**: "Anda menunjukkan gejala gangguan kecemasan generalisir"
✅ **Sebaiknya**: "Saya mendengar Anda merasa cemas akhir-akhir ini. Itu hal yang umum terjadi."

---

## Color Palette

### Primary Colors

**Sky Blue** (Primary)
- Hex: `#0369A1`
- RGB: `3, 105, 161`
- Usage: CTA buttons, active states, highlights
- Psychology: Calming, trustworthy, peaceful

**Sky 50** (Background)
- Hex: `#F0F9FF`
- Usage: Card backgrounds, subtle sections
- Psychology: Light, accessible, clean

**White** (Base)
- Hex: `#FFFFFF`
- Usage: Main backgrounds, cards
- Psychology: Clean, professional

### Supporting Colors

**Emerald Green** (Positive/Success)
- Hex: `#059669`
- Usage: Completion, confirmation, positive actions
- Psychology: Growth, wellness, positive outcome

**Yellow/Amber** (Caution/Screening Offer)
- Hex: `#D97706`
- Usage: Attention needed, screening offered
- Psychology: Awareness, gentle alert

**Orange** (Screening In Progress)
- Hex: `#EA580C`
- Usage: Active screening session
- Psychology: Energy, activity, progress

**Red** (Decline/Negative)
- Hex: `#DC2626`
- Usage: Decline actions, cancellations
- Psychology: Clarity on rejection

**Slate** (Neutral)
- Hex: `#64748B`
- Usage: Secondary text, disabled states
- Psychology: Neutral, unobtrusive

### Color Usage Guide

| Element | Color | When Used |
|---------|-------|-----------|
| Primary Buttons | Sky Blue | Main actions (Send, Proceed) |
| Success Actions | Emerald | Confirm, Complete, Accept |
| Warning Actions | Yellow/Orange | Caution needed |
| Decline Actions | Red | Reject, Cancel, No |
| Secondary Text | Slate | Helper text, descriptions |
| Backgrounds | Sky 50 / White | Card sections, surfaces |

---

## Typography

### Font Family
**Primary**: Inter or System Font Stack
```
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

### Font Weights & Sizes

#### Headings

**H1** (Main Page Title)
- Size: 48px (desktop), 32px (mobile)
- Weight: 900 (black)
- Letter-spacing: -0.02em (tight)
- Line-height: 1.1
- Example: "Dashboard Saya", "Asisten CPI"

**H2** (Section Title)
- Size: 32px (desktop), 24px (mobile)
- Weight: 800 (extra bold)
- Letter-spacing: -0.01em
- Line-height: 1.2

**H3** (Card Title)
- Size: 24px (desktop), 20px (mobile)
- Weight: 700 (bold)
- Letter-spacing: 0
- Line-height: 1.3

#### Body Text

**Body Large**
- Size: 18px
- Weight: 400 (regular)
- Line-height: 1.6
- Color: Gray-900
- Usage: Main content text

**Body Regular**
- Size: 16px
- Weight: 400 (regular)
- Line-height: 1.6
- Color: Gray-700
- Usage: Descriptions, helper text

**Body Small**
- Size: 14px
- Weight: 500 (medium)
- Line-height: 1.5
- Color: Gray-600
- Usage: Secondary information

**Label/Button Text**
- Size: 12px
- Weight: 700 (bold)
- Letter-spacing: 0.05em (wide)
- Text-transform: UPPERCASE
- Usage: Buttons, labels, badges

---

## Component Library

### Buttons

#### Primary Button
```
Background: Sky Blue (#0369A1)
Text: White
Padding: 12px 24px (desktop), 10px 20px (mobile)
Border-radius: 24px
Font: Bold, uppercase
State:
  - Default: Normal
  - Hover: Darker blue, shadow increase, translate up 2px
  - Active: Scale 95%
  - Disabled: Opacity 50%
```

**Usage**: Main actions (Send message, Proceed, Confirm)

#### Secondary Button
```
Background: Sky 50
Text: Sky Blue
Padding: 12px 24px
Border: 2px solid Sky Blue
Border-radius: 24px
State:
  - Hover: Background becomes Sky 100
  - Active: Scale 95%
```

**Usage**: Alternative actions (Cancel, Back)

#### Danger Button
```
Background: Red (#DC2626)
Text: White
Padding: 12px 24px
Border-radius: 24px
State:
  - Hover: Darker red
  - Active: Scale 95%
```

**Usage**: Destructive actions (Delete, Cancel booking)

#### Success Button
```
Background: Emerald (#059669)
Text: White
Padding: 12px 24px
Border-radius: 24px
Icon: Check icon
State:
  - Hover: Darker emerald
```

**Usage**: Positive confirmation (Yes, Accept)

### Cards

#### Standard Card
```
Background: White
Border: 1px solid Sky 100
Border-radius: 32px
Padding: 24px (desktop), 16px (mobile)
Shadow: shadow-xl (subtle)
Hover:
  - Shadow increase to shadow-2xl
  - Translate up 4px
  - Transition: 300ms
```

**Usage**: Menu items, content sections, results display

#### Info Card
```
Background: Sky 50
Border: 1px solid Sky 100
Border-radius: 24px
Padding: 16px
Icon: Info icon in top-left
Border-left: 4px solid Sky Blue
```

**Usage**: Important information, tips, guidelines

#### Warning Card
```
Background: Yellow 50
Border: 1px solid Yellow 200
Border-left: 4px solid Yellow 500
```

**Usage**: Cautions, screening offers, alerts

#### Success Card
```
Background: Emerald 50
Border: 1px solid Emerald 200
Border-left: 4px solid Emerald 500
```

**Usage**: Confirmations, completed actions

### Input Fields

#### Text Input
```
Background: Sky 50
Border: 1px solid Sky 100
Border-radius: 24px
Padding: 14px 18px
Font: Regular
Placeholder: Gray 400
Focus:
  - Ring: 8px ring-sky-200/30
  - Background: White
  - Border: Sky Blue
Disabled:
  - Opacity: 50%
  - Cursor: not-allowed
```

#### Text Area
```
Same as Text Input
Resize: vertical only
Min-height: 100px
```

#### Radio/Checkbox
```
Size: 20px x 20px
Border-radius: 4px
Accent-color: Sky Blue
```

### Badges & Tags

#### Status Badge
```
Padding: 6px 12px
Border-radius: 16px
Font: Bold, small, uppercase
Status variations:
  - Active: Emerald background, white text
  - Pending: Yellow background, dark text
  - Completed: Blue background, white text
  - Cancelled: Red background, white text
```

### Spacing System

```
Base unit: 4px

xs: 4px    → 0.25rem
sm: 8px    → 0.5rem
md: 12px   → 0.75rem
lg: 16px   → 1rem
xl: 24px   → 1.5rem
2xl: 32px  → 2rem
3xl: 48px  → 3rem
4xl: 64px  → 4rem
```

---

## Responsive Design

### Breakpoints

```
Mobile:  0px - 640px (sm)
Tablet:  641px - 1024px (md, lg)
Desktop: 1025px+ (xl, 2xl)
```

### Layout Guidelines

**Mobile** (< 640px)
- Full width layout
- Single column for cards
- Larger touch targets (44px minimum)
- Simplified navigation
- Vertical scrolling emphasis

**Tablet** (641px - 1024px)
- 2-column grid for cards
- Sidebar becomes collapsible
- Medium touch targets

**Desktop** (1025px+)
- 2-3 column grids
- Persistent sidebar (320px)
- Normal touch targets
- Hover states prominent

### Mobile-First Approach
- Design for mobile first
- Use `sm:`, `md:`, `lg:` prefixes
- Progressive enhancement for larger screens

---

## Interaction Patterns

### Page Transitions
```
Duration: 300ms
Easing: ease-in-out
Animation: fade-in + subtle scale (0.98 → 1)
Effect: Smooth entrance, no jarring
```

### Hover Effects
```
Cards:
  - Shadow increase (xl → 2xl)
  - Scale: 102% (1.02)
  - Background: Slight lightening

Buttons:
  - Background: Darker shade
  - Shadow: Increase
  - Text: Lift slightly up (translate -1px)

Links:
  - Underline: Fade in
  - Color: Darken
```

### Loading States
```
Spinner: 3 animated dots
Text: "Memproses..." / "Menunggu..." / "Memuat..."
Duration: Indefinite animation
Position: Center of container
```

### Empty States
```
Icon: Large (48px), centered
Heading: Clear, empowering message
Description: Helpful context
CTA Button: Clear primary action
Example: 
  Icon: FileText
  Heading: "Belum ada hasil screening"
  Description: "Lakukan screening untuk mendapatkan evaluasi kesehatan mental Anda"
  Button: "Mulai Screening"
```

---

## User Personas

### Persona 1: Budi (22, Student)
- **Background**: Mahasiswa tahun ketiga, merasa cemas dengan tugas kuliah
- **Goals**: Mencari tips mengatasi kecemasan, ingin tahu apakah perlu bantuan profesional
- **Pain Points**: Malu konsultasi langsung, tidak tahu kemana harus pergi
- **Tech Savvy**: Tinggi (aktif media sosial)
- **Journey**: 
  1. Kunjungi landing page → tertarik chatbot
  2. Chat tentang kecemasan
  3. Terima tawaran screening
  4. Lakukan screening
  5. Lihat hasil → "Kecemasan Sedang"
  6. Booking sesi dengan psikolog

### Persona 2: Ibu Siti (45, Professional)
- **Background**: Ibu rumah tangga + part-time, stres dengan pekerjaan dan keluarga
- **Goals**: Ingin lebih paham diri sendiri, cari strategi coping
- **Pain Points**: Sibuk, tidak punya waktu ke klinik
- **Tech Savvy**: Sedang (WhatsApp, tapi tidak sepenuhnya comfortable dengan teknologi)
- **Journey**:
  1. Chat dengan AI di mobile
  2. Senang dengan respons yang empati
  3. Baca artikel edukatif
  4. Screening untuk self-assessment
  5. Simpan hasil untuk referensi

### Persona 3: Dr. Andi (35, Psychologist)
- **Background**: Psikolog klinis, praktik pribadi
- **Goals**: Memperluas jangkauan pasien, manage sessions
- **Pain Points**: Paperwork banyak, sulit manage jadwal
- **Tech Savvy**: Tinggi
- **Journey**:
  1. Setup jadwal di dashboard
  2. Terima booking dari platform
  3. Manage client files
  4. Provide screening interpretation
  5. Track progress

---

## User Journeys

### Journey 1: First-Time User Discovery

```
┌─────────────────────────────────────────────────────┐
│         FIRST-TIME USER JOURNEY                     │
├─────────────────────────────────────────────────────┤
│                                                      │
│  1. AWARENESS → Landing Page                        │
│     - Hero section: "Konsultasi Kesehatan Mental"   │
│     - Benefit statements: edukasi, screening, pro   │
│     - CTA: "Mulai Gratis"                           │
│                                                      │
│  2. INTEREST → Features Overview                    │
│     - 3 main cards: Chat AI, Screening, Booking     │
│     - Testimonials dari pengguna                    │
│     - "Bagaimana caranya?" section                  │
│                                                      │
│  3. CONSIDERATION → About & Trust                   │
│     - Tim psikolog berpengalaman                    │
│     - Privacy & security guarantee                  │
│     - Frequently asked questions                    │
│                                                      │
│  4. DECISION → Register/Login                       │
│     - Email + password OR Google OAuth              │
│     - Quick profile setup (5 fields)                │
│     - Welcome email dengan tips                     │
│                                                      │
│  5. ENGAGEMENT → Dashboard                          │
│     - Welcome message personalized                  │
│     - 4 main menus highlighted                      │
│     - Suggested action: "Mulai Chat"                │
│                                                      │
└─────────────────────────────────────────────────────┘
```

### Journey 2: Chat to Screening to Booking

```
┌──────────────────────────────────────────────────────┐
│    CHAT → SCREENING → BOOKING FLOW                  │
├──────────────────────────────────────────────────────┤
│                                                       │
│  PHASE 1: CHAT CONSULTATION (normal_chat)           │
│  ─────────────────────────────────────────          │
│  User: "Saya merasa sedih terus-terusan"            │
│  AI: [Empathic response, validation]                │
│  AI: [Offers tips/coping strategies]                │
│  AI: [Detects potential need for screening]         │
│                                                       │
│  ↓                                                    │
│                                                       │
│  PHASE 2: SCREENING OFFER (offering_screening)      │
│  ────────────────────────────────────────           │
│  AI: "Berdasarkan yang Anda ceritakan, saya        │
│       pikir screening bisa membantu..."             │
│  UI: Shows 2 buttons                                │
│       [Green: "Ya, Saya Mau"] [Red: "Tidak"]       │
│  User: Clicks "Ya, Saya Mau"                        │
│                                                       │
│  ↓ (Auto-redirect after 1s)                         │
│                                                       │
│  PHASE 3: SCREENING SESSION (screening_in_progress)│
│  ────────────────────────────────────────          │
│  Progress bar: "Q1 / 20"                            │
│  Question: [Structured question from DB]           │
│  Options: [A, B, C, D - radio buttons]              │
│  Navigation: [Previous] [Next]                      │
│  User: Answers all 20 questions                     │
│                                                       │
│  ↓                                                    │
│                                                       │
│  PHASE 4: RESULTS (screening_in_progress → normal) │
│  ────────────────────────────────────────          │
│  Title: "Hasil Screening Anda"                      │
│  Score: "62 / 100"                                  │
│  Category: [Card with color] "Depresi Sedang"       │
│  Insight: [Educational explanation]                │
│  CTA: [Blue Button] "Booking dengan Psikolog"       │
│  Alternative: [Link] "Baca Artikel Terkait"        │
│                                                       │
│  ↓                                                    │
│                                                       │
│  PHASE 5: BOOKING (normal_chat)                     │
│  ────────────────────────────────────────          │
│  Step 1: Choose Service                            │
│    - Cards showing available services              │
│    - Duration, price clearly displayed             │
│  Step 2: Select Psychologist & Schedule            │
│    - Calendar view of available times              │
│    - Psychologist card: photo, name, specialties   │
│  Step 3: Confirm & Pay                             │
│    - Summary card with all details                 │
│    - Payment options                               │
│    - Confirmation notification                     │
│                                                       │
│  ✓ BOOKING COMPLETE                                │
│                                                       │
└──────────────────────────────────────────────────────┘
```

### Journey 3: Dashboard Deep Dive

```
┌────────────────────────────────────────────┐
│         USER DASHBOARD JOURNEY             │
├────────────────────────────────────────────┤
│                                             │
│  LANDING: Dashboard                        │
│  ─────────────                            │
│  Welcome: "Halo, Budi! 👋"                │
│  4 Menu cards in grid:                    │
│    [Chat] [Screening] [Booking] [Riwayat] │
│                                             │
│  USER CLICKS: "Hasil Screening"            │
│                                             │
│  VIEW 1: Screening Results Tab             │
│  ─────────────────────────────             │
│  List of past screenings:                  │
│  ┌─────────────────────────────┐           │
│  │ Screening Name              │           │
│  │ Depresi Sedang        [Detail] │         │
│  │ Score: 62    Date: 21 Feb     │         │
│  └─────────────────────────────┘           │
│  [Show chart] [Export as PDF]              │
│                                             │
│  USER CLICKS: "Riwayat"                    │
│                                             │
│  VIEW 2: Booking History Tab               │
│  ────────────────────────────               │
│  List of bookings:                         │
│  ┌─────────────────────────────┐           │
│  │ Konsultasi Individual       │           │
│  │ Status: [Confirmed - Green] │           │
│  │ 15 Mar 2026 | 10:00-11:00   │           │
│  │ Price: Rp 300.000           │           │
│  │ [Reschedule] [Cancel]       │           │
│  └─────────────────────────────┘           │
│                                             │
│  USER CLICKS: "Chat Konsultasi"            │
│                                             │
│  → Navigates to /chat page                │
│                                             │
└────────────────────────────────────────────┘
```

---

## Ethical Design Guidelines

### Principle 1: No Diagnosis
```
❌ DON'T:
- "Anda memiliki gangguan kecemasan"
- "Diagnosis: Depresi Mayor"
- "Kondisi Anda adalah..."

✅ DO:
- "Berdasarkan jawaban Anda, kondisi Anda dalam kategori sedang"
- "Hasil menunjukkan Anda mengalami gejala-gejala yang serupa dengan..."
- "Kategori ini menunjukkan Anda mungkin memerlukan support profesional"
```

### Principle 2: Always Direct to Professional
```
After screening results:
✅ "Untuk diagnosis dan rencana treatment yang tepat, 
    silakan konsultasi langsung dengan psikolog profesional kami."
```

### Principle 3: Validate Without Pathologizing
```
❌ "Apa yang Anda alami itu abnormal"
✅ "Banyak orang merasa demikian dalam situasi serupa"
```

### Principle 4: Empower, Don't Alarm
```
After serious screening result:
✅ "Hasil Anda menunjukkan perlu perhatian lebih. 
   Kami memiliki psikolog berpengalaman siap membantu Anda.
   Mari kita ambil langkah berikutnya bersama."

❌ "Anda berisiko tinggi. Segera cari bantuan."
```

### Principle 5: Preserve Human Connection
```
Chat AI should always say:
✅ "Untuk sesi yang lebih mendalam dan personal,
   pertimbangkan booking sesi dengan psikolog kami."

Never position AI as replacement for human therapist.
```

---

## Accessibility Guidelines

### Color Contrast
- All text must have at least 4.5:1 contrast ratio (WCAG AA)
- Important information shouldn't rely on color alone

### Typography
- Minimum font size: 14px (body text)
- Line height: minimum 1.5x font size
- Letter spacing: adequate for readability

### Interactive Elements
- Minimum touch target: 44px x 44px
- Focus indicators: clear and visible
- Keyboard navigation: all interactive elements accessible

### Images & Icons
- All icons have text labels
- Images have descriptive alt text
- Icons alone don't convey critical information

### Forms
- Labels associated with inputs
- Error messages clear and accessible
- Form fields properly grouped

### Screen Readers
- Semantic HTML (buttons are `<button>`, links are `<a>`)
- ARIA labels for complex components
- Heading hierarchy maintained (h1, h2, h3)

---

## Accessibility Checklist

- [ ] Color contrast: 4.5:1 minimum
- [ ] Font size: 14px minimum
- [ ] Touch targets: 44px x 44px minimum
- [ ] Keyboard navigation: Full support
- [ ] Focus indicators: Clear and visible
- [ ] Alt text: All images have descriptions
- [ ] Heading hierarchy: Proper order
- [ ] ARIA labels: Where needed
- [ ] Error handling: Clear messages
- [ ] Skip links: Provided where applicable

---

## Error Handling & Validation

### Input Validation

**Real-time Validation**
```
Email: 
- ✗ Shows error immediately if invalid format
- ✓ Shows checkmark when valid
- Helpful message: "Masukkan email yang valid"

Password:
- Shows strength indicator (Weak/Medium/Strong)
- Helper text: "Min 8 karakter, gabung huruf & angka"
```

### Error Messages

**Good error message:**
```
❌ "Error 422"
✓ "Email sudah terdaftar. Silakan gunakan email lain 
   atau klik 'Lupa Password' untuk reset."
```

**Error Card:**
```
Background: Red 50
Border-left: 4px solid Red 500
Icon: Alert circle
Title: "Oops, terjadi kesalahan"
Message: [Specific, actionable message]
Action: [Retry button]
```

### Success Messages

**Success Notification:**
```
Position: Top-right, slide in from right
Duration: 4 seconds auto-dismiss
Background: Emerald 50
Icon: CheckCircle
Message: "Pesan terkirim!" / "Perubahan disimpan!"
```

---

## Feedback & Micro-interactions

### Button Feedback
```
On click:
1. Scale down to 95% (visual confirmation)
2. Slight delay (100ms) for perceived feedback
3. Loading spinner appears if async
4. On success: brief success message
```

### Loading States
```
Chat bubbles: 3 bouncing dots animation
Forms: Disable all buttons, show spinner
Page load: Skeleton loaders with gradient shimmer
```

### Confirmation Dialogs
```
For destructive actions (cancel booking):
- Modal overlay with 30% opacity
- Title: Clear action description
- Message: Explain what will happen
- Buttons: [Cancel - secondary] [Confirm - danger]
- Default focus: Cancel button (safer)
```

---

## Copy Guidelines

### Chat AI Responses

**Greeting:**
```
"Halo! 👋 Saya asisten CPI, siap membantu Anda dalam 
perjalanan kesehatan mental Anda. Ada yang bisa saya bantu?"
```

**Validation (empathy):**
```
"Saya mendengarkan. Apa yang Anda rasakan sangat valid dan 
wajar dalam situasi itu."
```

**Offering Screening:**
```
"Dari apa yang Anda ceritakan, saya pikir screening kesehatan 
mental bisa membantu memberikan gambaran lebih jelas tentang 
kondisi Anda. Apakah Anda tertarik?"
```

**Referring to Professional:**
```
"Untuk mendapatkan panduan yang lebih personal dan rencana 
treatment yang tepat, saya sarankan Anda konsultasi langsung 
dengan psikolog profesional kami. Mereka siap membantu Anda."
```

### Button Labels

**Action-oriented:**
- ✓ "Mulai Chat"
- ✓ "Lakukan Screening"
- ✓ "Lihat Hasil"
- ✗ "Click here"
- ✗ "Go"

**Clear & Specific:**
- ✓ "Book Sesi 60 Menit"
- ✓ "Simpan Perubahan"
- ✗ "Submit"
- ✗ "OK"

---

## Performance & Loading

### Target Metrics
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.5s

### Optimization Strategies
1. Skeleton loaders for initial page load
2. Image optimization (WebP, lazy loading)
3. Code splitting by route
4. Service workers for offline support
5. API response caching

---

## Mobile-First Example: Chat Interface

### Mobile Layout (320px)
```
┌─────────────────────────────┐
│ ← Back  [Chat Mode]   ⋯     │  ← Header (fixed)
├─────────────────────────────┤
│                              │
│ [Bot message bubble]         │
│ Halo, ada yang bisa saya... │
│                              │
│                    [User msg]│
│              Saya cemas     │
│                              │
│ [Bot message]               │
│ Saya mendengarkan. Itu...   │
│                              │
│ [Action buttons]             │
│ ┌─────────────┬─────────────┐│
│ │ Ya, Saya... │ Tidak, Terima│
│ └─────────────┴─────────────┘│
│                              │
└─────────────────────────────┤
│ [Input field]                │
│ [Send button]                │
└─────────────────────────────┘
```

### Desktop Layout (1024px+)
```
┌──────────────────────────────────────────────────────┐
│ ← Home  [Chat Mode - Blue Badge]    [Settings] [Info]│
├──────────────────────────────────────────────────────┤
│                                                       │
│ [Quick tips card]  [Chat area]       [Sidebar]      │
│ - Take breaks     [Messages]         - Resources    │
│ - Practice       [Action buttons]    - Tips        │
│   breathing      [Input field]       - Contact     │
│                                                       │
└──────────────────────────────────────────────────────┘
```

---

## Summary: UX Principles

1. ✅ **Empathy First** - Every message should feel human, warm
2. ✅ **Clear Boundaries** - No diagnosis, always refer to professionals
3. ✅ **Simple Navigation** - 7 menus for users, easy to find things
4. ✅ **Visual Feedback** - Users know what's happening always
5. ✅ **Accessible Design** - Works for everyone, all abilities
6. ✅ **Mobile First** - Starts with mobile, scales to desktop
7. ✅ **Trust Building** - Security, professionalism, transparency
8. ✅ **Validation** - Users' feelings matter and are acknowledged

---

This UX system ensures the platform feels like a **caring guide** rather than a clinical tool, while maintaining professional standards and ethical boundaries.

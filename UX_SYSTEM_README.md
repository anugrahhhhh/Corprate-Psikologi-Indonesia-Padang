# Mental Health Chatbot - UX Design System Documentation

## 📚 Complete UX Documentation for Corporate Psikologi Indonesia (CPI)

This folder contains comprehensive UX/UI design documentation for your hybrid mental health chatbot system. Use these documents as reference for implementation, design decisions, and user experience guidelines.

---

## 📑 Documentation Files Overview

### 1. **UX_DESIGN_SYSTEM.md** ⭐ START HERE
**For**: Designers, Product Managers, Decision Makers
**Length**: ~400 lines | **Reading time**: 20-30 minutes

**Contains**:
- 🎯 **Platform Philosophy** - What CPI is and what it's NOT
- 🎨 **Brand Identity** - Core values, tone of voice, messaging examples
- 🌈 **Color Palette** - Primary, supporting colors with psychology & usage
- 📝 **Typography** - Font families, sizes, weights for all text levels
- 🧩 **Component Library** - Buttons, cards, inputs, badges specifications
- 📐 **Spacing System** - Base units and scale (4px-64px)
- 📱 **Responsive Design** - Mobile-first approach with breakpoints
- 🎭 **Interaction Patterns** - Transitions, animations, loading states
- 👥 **User Personas** - Budi (Student), Ibu Siti (Professional), Dr. Andi (Psychologist)
- ⚖️ **Ethical Design Guidelines** - NO diagnosis, always refer to professionals
- ♿ **Accessibility** - WCAG AA compliance, color contrast, keyboard nav

**Use this document**:
- As reference when making design decisions
- For color/typography questions
- To understand platform values & ethics
- To ensure consistency across UI elements
- For onboarding new team members

---

### 2. **WIREFRAMES_AND_LAYOUTS.md** 🎨 VISUAL REFERENCE
**For**: Developers, Designers, QA
**Length**: ~500 lines | **Reading time**: 25-35 minutes

**Contains**:
- 🗂️ **Page Hierarchy & Navigation Map** - How pages connect
- 📄 **Detailed Wireframes** for each page:
  - Landing Page (Hero, Features, Testimonials, FAQ, Footer)
  - Login/Register Pages
  - User Dashboard (Sidebar + Main layout)
  - Chat Page (Messages, state-aware inputs)
  - Screening Page (Progress bar, questions, results)
  - Booking Page (3-step form flow)
  - Profile Page (Tabs, settings)
  - Articles Page (Grid + sidebar layout)
- 📱 **Mobile Responsive Variations** - How layouts adapt to 320px
- ✨ **Animation & Transition Specs** - Timings, easing functions
- 📊 **Summary Table** - Quick reference for all pages

**Use this document**:
- When building new pages or components
- To understand expected layout structure
- To design responsive breakpoints
- To match visual hierarchy
- For wireframe reviews with stakeholders

---

### 3. **USER_FLOWS_AND_INTERACTIONS.md** 🔄 INTERACTION LOGIC
**For**: Developers, Designers, QA, Product Managers
**Length**: ~600 lines | **Reading time**: 30-45 minutes

**Contains**:
- 🗺️ **Complete User Journey Maps**:
  - New User (Registration → First Chat → Screening → Booking)
  - Existing User (Dashboard → Chat flow)
  - Screening Flow (Q&A → Results)
- 🔀 **Conversation State Machine** - normal_chat → offering_screening → screening_in_progress
- 🏗️ **Backend Processing Layers** - All 5 layers explained with flowcharts
- ⚡ **Interaction Triggers** - When & how states change
- 🚨 **Error Handling Flows** - Network errors, validation, payment timeouts
- ♿ **Accessibility Flows** - Keyboard navigation, screen readers
- ⚙️ **Performance Metrics** - Loading timings, caching strategies
- 📊 **Summary Table** - Quick lookup for all interactions

**Use this document**:
- To understand conversation state management
- When debugging user flows
- To implement error handling
- For QA testing scenarios
- To optimize performance
- For accessibility testing

---

### 4. **IMPLEMENTATION_GUIDE.md** 💻 DEVELOPER GUIDE
**For**: Frontend Developers
**Length**: ~400 lines | **Reading time**: 20-30 minutes

**Contains**:
- ⚙️ **Setup & Configuration** - Tailwind config, typography setup
- 🧩 **Component Implementation** - Code examples for:
  - Button component (all variants)
  - Card component (5 types)
  - Input component (with validation)
- ✅ **Page Implementation Checklist** - Dashboard, Chat, Screening, Booking
- 🔄 **State Management Patterns** - How to manage conversation state
- 🎨 **CSS Classes Reference** - Colors, components, spacing, responsive
- 🔁 **Common Patterns** - Loading, error, empty states
- ♿ **Accessibility Implementation** - Semantic HTML, ARIA, keyboard nav
- 🧪 **Testing Checklist** - Components, integration, accessibility tests
- 🚀 **Performance Optimization** - Image optimization, code splitting
- ✨ **Quick Reference Checklist** - Before committing code

**Use this document**:
- When writing component code
- As reference for class names & patterns
- For building new pages
- To ensure accessibility
- Before submitting PR

---

## 🚀 Quick Start Guide

### For Designers
1. Read: **UX_DESIGN_SYSTEM.md** (philosophy, colors, typography)
2. Reference: **WIREFRAMES_AND_LAYOUTS.md** (visual specifications)
3. Check: **USER_FLOWS_AND_INTERACTIONS.md** (interaction patterns)

### For Frontend Developers
1. Reference: **IMPLEMENTATION_GUIDE.md** (setup, components)
2. Use: **WIREFRAMES_AND_LAYOUTS.md** (layout structure)
3. Check: **USER_FLOWS_AND_INTERACTIONS.md** (state management)
4. Review: **UX_DESIGN_SYSTEM.md** (colors, typography, accessibility)

### For Product Managers
1. Read: **UX_DESIGN_SYSTEM.md** (philosophy, ethics)
2. Study: **USER_FLOWS_AND_INTERACTIONS.md** (user journeys)
3. Review: **WIREFRAMES_AND_LAYOUTS.md** (feature flows)

### For QA/Testers
1. Study: **USER_FLOWS_AND_INTERACTIONS.md** (all test scenarios)
2. Check: **WIREFRAMES_AND_LAYOUTS.md** (visual regression testing)
3. Reference: **IMPLEMENTATION_GUIDE.md** (accessibility testing)

---

## 📋 Key Design Decisions

### 1. Conversation State Management
The system uses 3 states to manage user interactions:
- **normal_chat**: User can type freely, chat through all processing layers
- **offering_screening**: System offers screening with Yes/No buttons
- **screening_in_progress**: User in active screening, chat disabled

**Why?** Ensures structured flow and prevents users from accidentally skipping screening offers.

### 2. Ethical Boundaries
- ❌ **NO diagnosis** - System categorizes conditions (Ringan/Sedang/Tinggi), doesn't diagnose
- ❌ **NO replacing professionals** - AI always recommends consulting psychologists
- ✅ **Triaging only** - Helps users understand when to seek professional help

**Why?** Maintains ethical responsibility while providing value.

### 3. Backend Layer Architecture
5-layer processing ensures intelligent routing:
1. **State Checking** - Manages conversation flow
2. **Safety** - Crisis detection
3. **FAQ** - Rule-based Q&A
4. **KB Retrieval** - Vector-based search
5. **AI Fallback** - LLM with context

**Why?** Balances rule-based certainty with AI flexibility.

### 4. Mobile-First Design
All layouts start with mobile (320px) first, then enhance for larger screens.

**Why?** Most users access via phones, ensures accessible base experience.

### 5. Blue + Green + Orange Color Scheme
- **Sky Blue** (#0369A1) - Calming, trustworthy, primary action
- **Emerald Green** (#059669) - Success, wellness, positive
- **Orange** (#EA580C) - Activity, attention, progress

**Why?** Research shows these colors convey empathy, trust, and hope.

---

## 🎯 Design System Principles

### 1. Empathy First
Every interaction should feel human and understanding, not clinical or corporate.

### 2. Clarity Over Cleverness
Use simple language, avoid mental health jargon users might not understand.

### 3. Consistency
Use the same patterns everywhere - colors, spacing, buttons, messaging.

### 4. Accessibility
At least WCAG AA compliance - minimum 44px touch targets, 4.5:1 contrast ratio.

### 5. Trust Building
Be transparent about data, security, professional credentials, limitations.

### 6. Action-Oriented
Every screen should have clear next step or CTA button.

### 7. Non-Judgmental Tone
Never shame or stigmatize - validate feelings, normalize seeking help.

---

## 📊 Component Inventory

### Buttons
| Variant | When to Use | Color |
|---------|------------|-------|
| Primary | Main actions (Send, Confirm, Proceed) | Sky Blue |
| Secondary | Alternative actions (Cancel, Back) | Sky 50 + Border |
| Success | Positive confirmations (Yes, Accept) | Emerald Green |
| Danger | Destructive actions (Delete, Decline) | Red |

### Cards
| Type | When to Use |
|------|------------|
| Default | Main content, menu items |
| Info | Tips, helpful information |
| Warning | Cautions, screening offers |
| Success | Confirmations, completed tasks |

### Input States
| State | Visual | Example |
|-------|--------|---------|
| Default | Sky 50 background | Empty field |
| Focused | White background, sky-600 border | User typing |
| Error | Red background, red border | Invalid email |
| Disabled | Gray, no interaction | Form not ready |

---

## 📱 Responsive Breakpoints

```
Mobile:  0px - 640px    (1 column layout)
Tablet:  641px - 1024px (2 column layout)
Desktop: 1025px+        (2-3 column layout)
```

All text sizes, padding, and spacing scale appropriately for each breakpoint.

---

## ♿ Accessibility Commitments

We commit to WCAG 2.1 AA compliance:
- ✅ Color contrast: 4.5:1 minimum
- ✅ Touch targets: 44px × 44px minimum
- ✅ Keyboard navigation: 100% functional
- ✅ Screen readers: Semantic HTML + ARIA labels
- ✅ Focus indicators: Always visible
- ✅ Form validation: Clear error messages
- ✅ Images: Descriptive alt text

---

## 🎨 Customization Guide

### To change primary color:
1. Update in `tailwind.config.js`: `colors.sky`
2. Find/replace `bg-sky-600` with new color throughout components
3. Update `UX_DESIGN_SYSTEM.md` with new color

### To change typography:
1. Update font in `globals.css`
2. Adjust sizes in heading/body classes
3. Test on mobile & desktop
4. Update `UX_DESIGN_SYSTEM.md`

### To add new component:
1. Follow existing component patterns from `IMPLEMENTATION_GUIDE.md`
2. Use design tokens (colors, spacing)
3. Test accessibility
4. Document in component library

---

## 📞 Reference Quick Links

### Color Palette
- Primary Blue: `#0369A1` (sky-600)
- Success Green: `#059669` (emerald-600)
- Warning Orange: `#EA580C` (orange-600)
- Error Red: `#DC2626` (red-600)
- Neutral Slate: `#64748B` (slate-600)

### Typography
- H1: 48px, weight 900, letter-spacing -0.02em
- H2: 32px, weight 800, letter-spacing -0.01em
- Body: 16px, weight 400, line-height 1.6
- Label: 12px, weight 700, uppercase

### Spacing
- xs: 4px, sm: 8px, md: 12px, lg: 16px
- xl: 24px, 2xl: 32px, 3xl: 48px, 4xl: 64px

### Border Radius
- Buttons: 24px (rounded-3xl)
- Cards: 32px (rounded-5xl)
- Inputs: 16px (rounded-2xl)

---

## 🚦 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Feb 22, 2026 | Initial UX system documentation |

---

## 📧 Contributing

When updating this UX system:
1. Update the relevant documentation file
2. Update this README if adding new docs
3. Get design review before implementing
4. Keep all docs in sync

---

## 📚 Additional Resources

### Internal Documentation
- **Backend Architecture**: `../backend/README.md`
- **API Documentation**: `../backend/API_DOCS.md`
- **Database Schema**: `../backend/migrations/`

### External Resources
- **Tailwind CSS**: https://tailwindcss.com
- **React Best Practices**: https://react.dev
- **WCAG Accessibility**: https://www.w3.org/WAI/WCAG21/quickref/
- **Material Design**: https://material.io/design

---

## 💡 Key Takeaways

### The CPI Platform is...
✅ An educational chatbot + screening tool + booking platform
✅ A bridge between users and professional psychologists
✅ Empathetic, clear, accessible, and ethical
✅ Designed for mobile-first, inclusive access

### The CPI Platform is NOT...
❌ A clinical diagnosis tool
❌ A replacement for professional therapy
❌ A generic chatbot
❌ Just another app

### For Every Feature, Ask:
- Is this empathetic and non-judgmental?
- Does it help users make informed decisions?
- Does it direct users to professionals when needed?
- Is it accessible to everyone?
- Is it simple and clear?

If the answer to any of these is "no", reconsider the feature.

---

## 🎓 Learning Path

### Week 1: Understanding
- [ ] Read UX_DESIGN_SYSTEM.md completely
- [ ] Study user personas and empathy
- [ ] Understand ethical boundaries
- [ ] Review color/typography system

### Week 2: Design
- [ ] Study wireframes in detail
- [ ] Understand user flows
- [ ] Review conversation state machine
- [ ] Practice creating new components following the system

### Week 3: Implementation
- [ ] Set up dev environment with design tokens
- [ ] Build sample components
- [ ] Test accessibility on real devices
- [ ] Get feedback from team

### Week 4: Mastery
- [ ] Implement full pages
- [ ] Debug complex flows
- [ ] Optimize performance
- [ ] Mentor others on system

---

## ✅ Quality Checklist

Before launching any page/feature:

**Design Quality**
- [ ] Follows color palette exactly
- [ ] Typography sizes match system
- [ ] Spacing uses 4px units
- [ ] All components look consistent
- [ ] Hover states implemented

**Functionality**
- [ ] User flow works as documented
- [ ] Error handling present
- [ ] Loading states shown
- [ ] Edge cases handled

**Accessibility**
- [ ] 4.5:1 color contrast
- [ ] 44px minimum touch targets
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Focus indicators visible

**Performance**
- [ ] Page loads < 2.5s
- [ ] Images optimized
- [ ] No console errors
- [ ] Responsive on all breakpoints

**Testing**
- [ ] Unit tests passing
- [ ] Integration tests passing
- [ ] Manual QA complete
- [ ] User feedback incorporated

---

## 🎉 You're Ready!

You now have everything you need to:
- 🎨 Design consistently with the UX system
- 💻 Implement features according to specs
- ♿ Build accessibly from day one
- 🚀 Launch with confidence

**Questions?** Refer back to the relevant documentation file or discuss with your team.

**Let's build an empathetic, trustworthy mental health platform together!** 🌟

---

**Last Updated**: February 22, 2026
**Version**: 1.0
**Maintained By**: Design & Development Team

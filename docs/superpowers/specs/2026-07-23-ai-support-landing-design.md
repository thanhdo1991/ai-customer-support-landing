# AI Customer Support Landing Page — Design Spec

**Date:** 2026-07-23
**Product:** AI Customer Support Chatbot — tự động hóa ticket cho small teams
**Approach:** AI-Driven Dynamic Landing (Cách 1)
**Style:** Glassmorphism + Dark/Light hybrid | Indigo + Emerald
**Target:** Small teams 2-50 người (B2B)

## 1. Overview

Landing page cho AI customer support SaaS, targeting small teams (2-50 people) cần tự động hóa support ticket. Triết lý "Show, don't tell" — demo trực tiếp AI chat ngay trên hero.

## 2. Section Flow

### 2.1 Hero — "AI That Answers Your Customers. Instantly."

- **Layout:** Split hero
  - **Left:** Headline + subheadline + email input CTA + trust micro-text
  - **Right:** Live chat preview widget (animated AI bubble demo — AI đang giải quyết ticket real-time)
- **Visual:** Dark gradient bg (#0F172A → #1E1B4B), Indigo glow accent, glassmorphism chat widget
- **CTA:** Email input + "Start Free Trial" button + "14-day free trial, no credit card"
- **Animation:** Chat bubble typing indicator pulsing, staggered entrance

### 2.2 Trust Bar

- Customer logos (well-known small team tools)
- Key stats: "10k+ tickets resolved", "99.9% uptime", "4.9★ rating", "Used by 500+ teams"
- Light section (#F8FAFC) as visual break from dark hero

### 2.3 How It Works — 3 Steps

- Step 1: Customer sends message (icon: chat bubble)
- Step 2: AI understands & resolves (icon: brain/lightbulb)
- Step 3: Ticket auto-closed (icon: checkmark)
- Mỗi bước có icon + short description + subtle connection line
- Scroll-triggered reveal animation

### 2.4 Features — Bento Grid

6 features trong bento grid layout (3×2):

| Feature | Icon | Description |
|---------|------|-------------|
| Auto-Reply | 🤖 | Instant AI responses 24/7 |
| Smart Routing | 🔀 | Route to right team member when needed |
| Knowledge Base AI | 📚 | Learns from your docs & FAQs |
| Sentiment Analysis | 💡 | Detect customer mood & urgency |
| Multi-Channel | 📱 | Email, chat, social — one inbox |
| Analytics Dashboard | 📊 | Track response times & satisfaction |

- **Design:** Indigo gradient hover effect, glassmorphism cards, subtle border

### 2.5 Testimonials

- 3 testimonial cards with avatar, name, role, company, quote
- Key quote: *"We reduced response time from 2 hours to 30 seconds."*
- Grid layout, light section

### 2.6 Pricing — 3 Tiers

| Tier | Price | Key Feature | Highlight |
|------|-------|-------------|-----------|
| Starter | Free | 100 tickets/month | Good for testing |
| **Pro** | **$29/month** | **1,000 tickets/month** | **🔥 Most Popular** |
| Business | $79/month | Unlimited tickets | For growing teams |

- Annual discount: 20% off
- Pro tier highlighted with Indigo glow + "Most Popular" badge
- Each card: tier name, price, feature list, CTA button

### 2.7 FAQ — Accordion

- "Can I customize the AI responses?"
- "Which platforms do you integrate with?"
- "What happens when the AI can't answer?"
- "Is my customer data secure?"
- "Can I switch plans anytime?"

### 2.8 Final CTA

- Big headline: "Start Supporting Smarter Today"
- Email input + "Get Started" button
- "No credit card required. 14-day free trial."
- Gradient bg with subtle grid pattern

## 3. Design System

### Colors
| Role | Color | Hex |
|------|-------|-----|
| Primary | Indigo | #6366F1 |
| Primary Dark | Indigo deep | #4F46E5 |
| Accent | Emerald | #059669 |
| Background Dark | Dark Navy | #0F172A |
| Background Dark-2 | Deep Indigo | #1E1B4B |
| Background Light | Off-white | #F8FAFC |
| Card Dark | Dark Card | #1E293B |
| Text Light | | #F8FAFC |
| Text Muted | | #94A3B8 |
| Border | | #334155 |

### Typography
- **Headings:** Plus Jakarta Sans (ExtraBold 800, Bold 700)
- **Body:** Inter (Regular 400, Medium 500)
- **Mono:** JetBrains Mono (data labels, preview)

### Effects
- Glassmorphism: backdrop-filter: blur(12px), semi-transparent bg
- Bento grid layout cho features section
- Scroll-triggered reveal: fade-in + slide-up (Intersection Observer)
- Chat bubble animation: typing indicator


## 4. Responsive Breakpoints

- **Desktop (≥1024px):** Full layout, bento grid 3×2, split hero
- **Tablet (768-1023px):** Stacked hero, features 2×3, testimonials 2 cols
- **Mobile (<768px):** Single column, stacked everything, simplified animations

## 5. Tech Stack

- HTML + Tailwind CSS (CDN)
- Intersection Observer API (scroll animations, no library needed)
- Vanilla JS cho chat preview animation
- Google Fonts: Plus Jakarta Sans, Inter, JetBrains Mono

## 6. Accessibility

- WCAG AA contrast ratios (Indigo #6366F1 on dark bg needs careful checking)
- prefers-reduced-motion respected
- Semantic HTML structure (h1-h2, nav, section, etc.)
- Focus states on all interactive elements
- Alt text on all images/icons

## 7. Out of Scope

- No backend/authentication
- No actual chat functionality (just visual demo)
- No CMS integration
- No analytics tracking (can be added later)

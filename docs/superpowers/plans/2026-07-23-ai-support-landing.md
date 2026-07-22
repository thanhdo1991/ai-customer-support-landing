# AI Customer Support Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready landing page for an AI Customer Support chatbot targeting small teams (2-50 employees).

**Architecture:** Single-page static landing with 8 sections (Hero → Trust → How It Works → Features → Testimonials → Pricing → FAQ → CTA). Uses Tailwind CSS CDN for utility styles, custom CSS for glassmorphism/animations, and vanilla JS for scroll-reveal + chat preview animation. No build step, no framework.

**Tech Stack:** HTML5, Tailwind CSS (CDN v3.4+), Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono), Vanilla JS (Intersection Observer)

## Global Constraints

- No build step — zero config, open index.html directly in browser
- Tailwind CSS loaded via CDN `<script>` tag (no npm/postcss)
- All Google Fonts loaded via `<link>` from fonts.googleapis.com
- WCAG AA contrast minimums respected
- `prefers-reduced-motion` respected (no animations when enabled)
- Fully responsive: desktop (≥1024px), tablet (768-1023px), mobile (<768px)
- No external JS libraries except Tailwind CDN and Google Fonts
- All icons: inline SVG or Unicode emoji (no icon library dependency)

---

### File Structure

```
D:\empty3\
├── index.html            # Main HTML — all 8 sections, Tailwind classes
├── style.css             # Custom CSS: glassmorphism, animations, bento grid, responsive overrides
└── script.js             # Vanilla JS: chat preview typing animation, scroll reveal (IO), FAQ accordion, mobile menu
```

**Design tokens (shared across files):**
- Colors: `--primary: #6366F1`, `--primary-dark: #4F46E5`, `--accent: #059669`, `--bg-dark: #0F172A`, `--bg-dark-2: #1E1B4B`, `--bg-light: #F8FAFC`, `--card-dark: #1E293B`, `--text-light: #F8FAFC`, `--text-muted: #94A3B8`, `--border: #334155`
- Fonts: `--font-display: 'Plus Jakarta Sans', sans-serif`, `--font-body: 'Inter', sans-serif`, `--font-mono: 'JetBrains Mono', monospace`
- Breakpoints: `lg: 1024px`, `md: 768px`

---

### Task 1: HTML Structure — All 8 Sections

**Files:**
- Create: `D:\empty3\index.html`

**Interfaces:**
- Consumes: nothing (first task)
- Produces: HTML with `id` anchors (`#hero`, `#trust`, `#how-it-works`, `#features`, `#testimonials`, `#pricing`, `#faq`, `#cta`), Tailwind classes, and script/style links

- [ ] **Step 1: Write the HTML `<head>` and navigation**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SupportAI — AI Customer Support for Small Teams</title>
  <meta name="description" content="Automate your customer support with AI. Instant answers, smart routing, 24/7 coverage. Start free." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: { DEFAULT: '#6366F1', dark: '#4F46E5', light: '#818CF8' },
            accent: { DEFAULT: '#059669', light: '#10B981' },
            dark: { DEFAULT: '#0F172A', 1: '#1E1B4B', 2: '#1E293B' },
            light: { DEFAULT: '#F8FAFC', muted: '#94A3B8' },
          },
          fontFamily: {
            display: ['"Plus Jakarta Sans"', 'sans-serif'],
            body: ['Inter', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
        },
      },
    }
  </script>
  <link rel="stylesheet" href="style.css" />
</head>
<body class="bg-dark text-light font-body">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full z-50 backdrop-blur-xl bg-dark/80 border-b border-[#334155]/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#" class="flex items-center gap-2 font-display font-bold text-xl">
        <span class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm">AI</span>
        SupportAI
      </a>
      <div class="hidden md:flex items-center gap-8 text-sm text-light-muted">
        <a href="#features" class="hover:text-primary transition-colors">Features</a>
        <a href="#how-it-works" class="hover:text-primary transition-colors">How It Works</a>
        <a href="#pricing" class="hover:text-primary transition-colors">Pricing</a>
        <a href="#cta" class="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full transition-all hover:shadow-lg hover:shadow-primary/25">Get Started</a>
      </div>
      <!-- Mobile menu button -->
      <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg hover:bg-dark-2 transition-colors" aria-label="Toggle menu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>
    <!-- Mobile menu -->
    <div id="mobile-menu" class="hidden md:hidden px-4 pb-4 border-t border-[#334155]/50 pt-4">
      <div class="flex flex-col gap-3 text-sm text-light-muted">
        <a href="#features" class="hover:text-primary transition-colors">Features</a>
        <a href="#how-it-works" class="hover:text-primary transition-colors">How It Works</a>
        <a href="#pricing" class="hover:text-primary transition-colors">Pricing</a>
        <a href="#cta" class="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-center transition-all">Get Started</a>
      </div>
    </div>
  </nav>
```

- [ ] **Step 2: Write Hero section (split layout with chat preview)**

```html
  <!-- Hero -->
  <section id="hero" class="min-h-screen pt-24 flex items-center relative overflow-hidden">
    <!-- Background gradient glow -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left: Text + CTA -->
        <div class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary-light mb-6">
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            AI-Powered Support for Small Teams
          </div>
          <h1 class="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            AI That Answers<br/>
            <span class="text-primary-light">Your Customers.</span><br/>
            <span class="bg-gradient-to-r from-primary-light to-accent-light bg-clip-text text-transparent">Instantly.</span>
          </h1>
          <p class="text-light-muted text-lg sm:text-xl mb-8 max-w-lg mx-auto lg:mx-0">
            Automate 80% of support tickets with AI that learns from your docs. 
            Small teams, enterprise-grade responses.
          </p>
          <form class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0 mb-4" onsubmit="event.preventDefault(); alert('Trial started! 🎉')">
            <input type="email" placeholder="Enter your work email" required class="flex-1 px-5 py-3.5 rounded-xl bg-dark-2 border border-[#334155] text-light placeholder:text-light-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all" />
            <button type="submit" class="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold transition-all hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap">
              Start Free Trial
            </button>
          </form>
          <p class="text-light-muted/60 text-sm">No credit card required · 14-day free trial</p>
        </div>
        <!-- Right: Chat Preview -->
        <div class="relative">
          <div class="chat-widget w-full max-w-md mx-auto">
            <!-- Chat header -->
            <div class="chat-header">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">AI</div>
                <div>
                  <p class="font-semibold text-sm">SupportAI Bot</p>
                  <p class="text-xs text-light-muted/70">Online</p>
                </div>
              </div>
              <span class="w-2 h-2 rounded-full bg-accent"></span>
            </div>
            <!-- Chat messages -->
            <div class="chat-body" id="chat-body">
              <div class="chat-msg user">Hi! I need help resetting my password.</div>
              <div class="chat-msg ai" id="typing-msg">
                <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
              </div>
              <div class="chat-msg ai" id="ai-response" style="display:none">
                I can help with that! 🔐 Let me verify your account...
                <div class="mt-2 p-2 rounded-lg bg-dark-2/50 text-xs border border-[#334155]/50">
                  ✅ Verified: you@company.com<br/>
                  → Sending reset link now
                </div>
                <div class="mt-2 text-accent-light text-xs font-medium">✓ Ticket #3421 resolved in 12 seconds</div>
              </div>
            </div>
            <!-- Chat input -->
            <div class="chat-input">
              <input type="text" placeholder="Type your message..." disabled class="flex-1 bg-transparent text-light placeholder:text-light-muted/40 focus:outline-none text-sm" />
              <button disabled class="text-primary-light">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
              </button>
            </div>
          </div>
          <!-- Floating badge -->
          <div class="absolute -bottom-4 -right-4 bg-accent/10 border border-accent/20 rounded-xl px-4 py-2 text-sm backdrop-blur-xl">
            <span class="text-accent-light font-semibold">4.9★</span>
            <span class="text-light-muted"> from 500+ teams</span>
          </div>
        </div>
      </div>
    </div>
  </section>
```

- [ ] **Step 3: Write Trust Bar section**

```html
  <!-- Trust Bar -->
  <section id="trust" class="py-16 bg-light">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p class="text-center text-sm font-semibold uppercase tracking-wider text-[#64748B] mb-10">Trusted by innovative small teams</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
        <!-- Logo placeholders — replace with real logos -->
        <div class="h-8 flex items-center font-display font-bold text-xl text-[#94A3B8]">TechFlow</div>
        <div class="h-8 flex items-center font-display font-bold text-xl text-[#94A3B8]">StartupX</div>
        <div class="h-8 flex items-center font-display font-bold text-xl text-[#94A3B8]">NeoBuild</div>
        <div class="h-8 flex items-center font-display font-bold text-xl text-[#94A3B8]">CloudLabs</div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10 text-center">
        <div><span class="font-display font-bold text-3xl text-dark">10k+</span><p class="text-[#64748B] text-sm mt-1">Tickets Resolved</p></div>
        <div><span class="font-display font-bold text-3xl text-dark">99.9%</span><p class="text-[#64748B] text-sm mt-1">Uptime</p></div>
        <div><span class="font-display font-bold text-3xl text-dark">4.9★</span><p class="text-[#64748B] text-sm mt-1">Avg Rating</p></div>
        <div><span class="font-display font-bold text-3xl text-dark">500+</span><p class="text-[#64748B] text-sm mt-1">Teams</p></div>
      </div>
    </div>
  </section>
```

- [ ] **Step 4: Write How It Works section**

```html
  <!-- How It Works -->
  <section id="how-it-works" class="py-24 bg-dark">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="font-display font-bold text-3xl sm:text-4xl mb-4">How It Works</h2>
        <p class="text-light-muted text-lg max-w-2xl mx-auto">From customer message to resolved ticket — in seconds, not hours.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8 relative">
        <!-- Step 1 -->
        <div class="step-card text-center">
          <div class="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 text-3xl">💬</div>
          <h3 class="font-display font-bold text-xl mb-3">1. Customer Reaches Out</h3>
          <p class="text-light-muted">Via email, chat, or social media. Our AI captures the request instantly.</p>
        </div>
        <!-- Connector line (desktop) -->
        <div class="hidden md:block absolute top-8 left-[calc(16.67%+4rem)] right-[calc(16.67%+4rem)] h-px bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40"></div>
        <!-- Step 2 -->
        <div class="step-card text-center">
          <div class="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 text-3xl">🧠</div>
          <h3 class="font-display font-bold text-xl mb-3">2. AI Understands & Resolves</h3>
          <p class="text-light-muted">Trained on your knowledge base. Answers accurately, routes complex issues to humans.</p>
        </div>
        <!-- Step 3 -->
        <div class="step-card text-center">
          <div class="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 text-3xl">✅</div>
          <h3 class="font-display font-bold text-xl mb-3">3. Ticket Auto-Closed</h3>
          <p class="text-light-muted">Customer gets resolution. Ticket logged. Your team stays focused on what matters.</p>
        </div>
      </div>
    </div>
  </section>
```

- [ ] **Step 5: Write Features section (Bento Grid)**

```html
  <!-- Features -->
  <section id="features" class="py-24 bg-dark-1">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="font-display font-bold text-3xl sm:text-4xl mb-4">Everything You Need</h2>
        <p class="text-light-muted text-lg max-w-2xl mx-auto">Enterprise-grade support features, designed for small teams.</p>
      </div>
      <div class="bento-grid">
        <div class="bento-card bento-col-2">
          <div class="text-3xl mb-4">🤖</div>
          <h3 class="font-display font-bold text-xl mb-2">Auto-Reply</h3>
          <p class="text-light-muted">AI responds instantly to common questions 24/7. Based on your knowledge base and past tickets.</p>
        </div>
        <div class="bento-card">
          <div class="text-3xl mb-4">🔀</div>
          <h3 class="font-display font-bold text-xl mb-2">Smart Routing</h3>
          <p class="text-light-muted">When AI can't answer, it routes to the right team member with full context.</p>
        </div>
        <div class="bento-card">
          <div class="text-3xl mb-4">📚</div>
          <h3 class="font-display font-bold text-xl mb-2">Knowledge Base AI</h3>
          <p class="text-light-muted">Learns from your docs, FAQs, and past tickets. Gets smarter every day.</p>
        </div>
        <div class="bento-card">
          <div class="text-3xl mb-4">💡</div>
          <h3 class="font-display font-bold text-xl mb-2">Sentiment Analysis</h3>
          <p class="text-light-muted">Detects customer mood and urgency. Flags angry or urgent messages in real-time.</p>
        </div>
        <div class="bento-card">
          <div class="text-3xl mb-4">📱</div>
          <h3 class="font-display font-bold text-xl mb-2">Multi-Channel</h3>
          <p class="text-light-muted">Email, live chat, social media — all conversations in one dashboard.</p>
        </div>
        <div class="bento-card bento-row-2 bento-col-2">
          <div class="text-3xl mb-4">📊</div>
          <h3 class="font-display font-bold text-xl mb-2">Analytics Dashboard</h3>
          <p class="text-light-muted mb-4">Track response times, customer satisfaction, ticket volume, and team performance in real-time.</p>
          <!-- Mini chart mockup -->
          <div class="flex items-end gap-2 h-20">
            <div class="flex-1 bg-primary/30 rounded-t-md" style="height:40%"></div>
            <div class="flex-1 bg-primary/40 rounded-t-md" style="height:60%"></div>
            <div class="flex-1 bg-primary/60 rounded-t-md" style="height:75%"></div>
            <div class="flex-1 bg-primary/80 rounded-t-md" style="height:90%"></div>
            <div class="flex-1 bg-primary/60 rounded-t-md" style="height:70%"></div>
            <div class="flex-1 bg-primary/40 rounded-t-md" style="height:55%"></div>
            <div class="flex-1 bg-accent/60 rounded-t-md" style="height:85%"></div>
            <div class="flex-1 bg-accent/40 rounded-t-md" style="height:65%"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
```

- [ ] **Step 6: Write Testimonials + Pricing sections**

```html
  <!-- Testimonials -->
  <section id="testimonials" class="py-24 bg-light">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-dark mb-4">Loved by Small Teams</h2>
        <p class="text-[#64748B] text-lg">See how teams like yours are transforming their support.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="testimonial-card">
          <div class="flex items-center gap-1 mb-4">${'★'.repeat(5)}</div>
          <p class="text-dark mb-6">"We reduced response time from 2 hours to 30 seconds. Our customers noticed immediately."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">SK</div>
            <div><p class="font-semibold text-dark text-sm">Sarah Kim</p><p class="text-[#64748B] text-xs">CEO, TechFlow (12 people)</p></div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="flex items-center gap-1 mb-4">${'★'.repeat(5)}</div>
          <p class="text-dark mb-6">"Setup took 10 minutes. The AI already knew answers from our FAQ. Magic."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">MR</div>
            <div><p class="font-semibold text-dark text-sm">Mike Rodriguez</p><p class="text-[#64748B] text-xs">CTO, NeoBuild (8 people)</p></div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="flex items-center gap-1 mb-4">${'★'.repeat(5)}</div>
          <p class="text-dark mb-6">"Our support team of 3 handles what used to need 10 people. Game changer."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-[#F59E0B]/20 flex items-center justify-center font-bold text-[#F59E0B]">AL</div>
            <div><p class="font-semibold text-dark text-sm">Anna Liu</p><p class="text-[#64748B] text-xs">Head of Support, CloudLabs (25 people)</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section id="pricing" class="py-24 bg-dark-1">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="font-display font-bold text-3xl sm:text-4xl mb-4">Simple, Transparent Pricing</h2>
        <p class="text-light-muted text-lg">Start free. Upgrade when you grow.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <!-- Starter -->
        <div class="pricing-card">
          <h3 class="font-display font-bold text-xl mb-2">Starter</h3>
          <p class="text-light-muted text-sm mb-6">Perfect for trying us out</p>
          <p class="font-display font-bold text-4xl mb-6">$0<span class="text-light-muted text-lg font-body">/mo</span></p>
          <ul class="space-y-3 mb-8 text-sm">
            <li class="flex items-center gap-2">✅ <span>100 tickets/month</span></li>
            <li class="flex items-center gap-2">✅ <span>AI auto-reply</span></li>
            <li class="flex items-center gap-2">✅ <span>Email channel</span></li>
            <li class="flex items-center gap-2">✅ <span>Basic analytics</span></li>
          </ul>
          <a href="#cta" class="block w-full text-center py-3 rounded-xl border border-[#334155] hover:border-primary/50 text-light transition-all">Get Started</a>
        </div>
        <!-- Pro (Recommended) -->
        <div class="pricing-card pricing-recommended relative">
          <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-semibold px-4 py-1 rounded-full">🔥 Most Popular</div>
          <h3 class="font-display font-bold text-xl mb-2">Pro</h3>
          <p class="text-light-muted text-sm mb-6">For growing teams</p>
          <p class="font-display font-bold text-4xl mb-2">$29<span class="text-light-muted text-lg font-body">/mo</span></p>
          <p class="text-accent-light text-sm mb-6">$23/mo billed annually (save 20%)</p>
          <ul class="space-y-3 mb-8 text-sm">
            <li class="flex items-center gap-2">✅ <span><strong>1,000 tickets/month</strong></span></li>
            <li class="flex items-center gap-2">✅ <span>Multi-channel (email + chat + social)</span></li>
            <li class="flex items-center gap-2">✅ <span>Smart routing</span></li>
            <li class="flex items-center gap-2">✅ <span>Knowledge base AI</span></li>
            <li class="flex items-center gap-2">✅ <span>Sentiment analysis</span></li>
            <li class="flex items-center gap-2">✅ <span>Advanced analytics</span></li>
          </ul>
          <a href="#cta" class="block w-full text-center py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold transition-all hover:shadow-lg hover:shadow-primary/25">Start Free Trial</a>
        </div>
        <!-- Business -->
        <div class="pricing-card">
          <h3 class="font-display font-bold text-xl mb-2">Business</h3>
          <p class="text-light-muted text-sm mb-6">For high-volume teams</p>
          <p class="font-display font-bold text-4xl mb-6">$79<span class="text-light-muted text-lg font-body">/mo</span></p>
          <ul class="space-y-3 mb-8 text-sm">
            <li class="flex items-center gap-2">✅ <span><strong>Unlimited tickets</strong></span></li>
            <li class="flex items-center gap-2">✅ <span>Everything in Pro</span></li>
            <li class="flex items-center gap-2">✅ <span>Priority support</span></li>
            <li class="flex items-center gap-2">✅ <span>Custom AI training</span></li>
            <li class="flex items-center gap-2">✅ <span>API access</span></li>
            <li class="flex items-center gap-2">✅ <span>SSO & SAML</span></li>
          </ul>
          <a href="#cta" class="block w-full text-center py-3 rounded-xl border border-[#334155] hover:border-primary/50 text-light transition-all">Contact Sales</a>
        </div>
      </div>
    </div>
  </section>
```

- [ ] **Step 7: Write FAQ + Final CTA + Footer**

```html
  <!-- FAQ -->
  <section id="faq" class="py-24 bg-dark">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="font-display font-bold text-3xl sm:text-4xl mb-4">Frequently Asked Questions</h2>
      </div>
      <div class="space-y-4" id="faq-container">
        <div class="faq-item">
          <button class="faq-question w-full flex items-center justify-between text-left py-4 px-6 rounded-xl bg-dark-2 border border-[#334155]/50 hover:border-primary/30 transition-all">
            <span>Can I customize the AI responses?</span>
            <svg class="faq-chevron w-5 h-5 text-light-muted transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="faq-answer px-6 py-4 text-light-muted">
            Absolutely! You can train the AI on your knowledge base, FAQs, and past tickets. Set custom response templates and tone of voice. The AI adapts to your brand.
          </div>
        </div>
        <div class="faq-item">
          <button class="faq-question w-full flex items-center justify-between text-left py-4 px-6 rounded-xl bg-dark-2 border border-[#334155]/50 hover:border-primary/30 transition-all">
            <span>Which platforms do you integrate with?</span>
            <svg class="faq-chevron w-5 h-5 text-light-muted transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="faq-answer px-6 py-4 text-light-muted">
            We integrate with Slack, Discord, Intercom, Zendesk, HelpScout, Gmail, Outlook, and more. Plus a public API for custom integrations.
          </div>
        </div>
        <div class="faq-item">
          <button class="faq-question w-full flex items-center justify-between text-left py-4 px-6 rounded-xl bg-dark-2 border border-[#334155]/50 hover:border-primary/30 transition-all">
            <span>What happens when the AI can't answer?</span>
            <svg class="faq-chevron w-5 h-5 text-light-muted transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="faq-answer px-6 py-4 text-light-muted">
            Smart routing kicks in. The ticket is automatically assigned to the right team member with full context — customer messages, AI attempt history, and suggested response.
          </div>
        </div>
        <div class="faq-item">
          <button class="faq-question w-full flex items-center justify-between text-left py-4 px-6 rounded-xl bg-dark-2 border border-[#334155]/50 hover:border-primary/30 transition-all">
            <span>Is my customer data secure?</span>
            <svg class="faq-chevron w-5 h-5 text-light-muted transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="faq-answer px-6 py-4 text-light-muted">
            Yes. SOC 2 Type II certified, GDPR compliant, and data is encrypted at rest and in transit. We never train on your customer data.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Final CTA -->
  <section id="cta" class="py-24 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-br from-primary/20 via-dark to-accent/10"></div>
    <div class="absolute inset-0" style="background-image: radial-gradient(circle at 25% 50%, rgba(99,102,241,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(5,150,105,0.05) 0%, transparent 50%)"></div>
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h2 class="font-display font-bold text-3xl sm:text-5xl mb-6">Start Supporting Smarter Today</h2>
      <p class="text-light-muted text-lg mb-8">Join 500+ small teams that trust SupportAI. No risk, no credit card.</p>
      <form class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onsubmit="event.preventDefault(); alert('Trial started! 🎉')">
        <input type="email" placeholder="Enter your work email" required class="flex-1 px-5 py-3.5 rounded-xl bg-dark-2 border border-[#334155] text-light placeholder:text-light-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all" />
        <button type="submit" class="px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold transition-all hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap">
          Get Started →
        </button>
      </form>
      <p class="text-light-muted/60 text-sm mt-4">No credit card required · 14-day free trial</p>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-8 border-t border-[#334155]/50 bg-dark">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-light-muted">
      <p>© 2026 SupportAI. All rights reserved.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:text-primary transition-colors">Privacy</a>
        <a href="#" class="hover:text-primary transition-colors">Terms</a>
        <a href="#" class="hover:text-primary transition-colors">Contact</a>
      </div>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 8: Verify HTML saves correctly**

Expected: File `D:\empty3\index.html` created with all 8 sections, navigation, footer, and links to `style.css` + `script.js`.

---

### Task 2: Custom CSS — Glassmorphism, Animations, Bento Grid, Responsive

**Files:**
- Create: `D:\empty3\style.css`

**Interfaces:**
- Consumes: HTML with classes from Task 1
- Produces: CSS loaded by `<link rel="stylesheet" href="style.css" />` in index.html

- [ ] **Step 1: Write base styles + theme variables**

```css
/* ========== Base & Design Tokens ========== */
:root {
  --primary: #6366F1;
  --primary-dark: #4F46E5;
  --primary-light: #818CF8;
  --accent: #059669;
  --accent-light: #10B981;
  --bg-dark: #0F172A;
  --bg-dark-1: #1E1B4B;
  --bg-dark-2: #1E293B;
  --bg-light: #F8FAFC;
  --text-light: #F8FAFC;
  --text-muted: #94A3B8;
  --border: #334155;
}

html {
  scroll-behavior: smooth;
}

::selection {
  background: var(--primary);
  color: white;
}
```

- [ ] **Step 2: Write glassmorphism chat widget styles**

```css
/* ========== Chat Widget ========== */
.chat-widget {
  background: rgba(30, 41, 59, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.15), 0 0 80px rgba(99, 102, 241, 0.05);
}

.chat-header {
  padding: 16px 20px;
  border-bottom: 1px solid rgba(51, 65, 85, 0.5);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-body {
  padding: 16px 20px;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-msg {
  max-width: 85%;
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.5;
  animation: msg-enter 0.3s ease-out;
}

@keyframes msg-enter {
  from { opacity: 0; transform: translateY(8px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.chat-msg.user {
  align-self: flex-end;
  background: var(--primary);
  color: white;
  border-bottom-right-radius: 4px;
}

.chat-msg.ai {
  align-self: flex-start;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(51, 65, 85, 0.5);
  border-bottom-left-radius: 4px;
}

.chat-input {
  padding: 12px 20px;
  border-top: 1px solid rgba(51, 65, 85, 0.5);
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Typing animation */
.typing-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-muted);
  margin-right: 4px;
  animation: typing-bounce 1.4s infinite;
}
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; margin-right: 0; }

@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-6px); }
}
```

- [ ] **Step 3: Write How It Works step cards**

```css
/* ========== Step Cards ========== */
.step-card {
  padding: 32px 24px;
  border-radius: 20px;
  background: rgba(30, 41, 59, 0.3);
  border: 1px solid rgba(51, 65, 85, 0.3);
  transition: all 0.3s ease;
}

.step-card:hover {
  border-color: rgba(99, 102, 241, 0.3);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(99, 102, 241, 0.1);
}
```

- [ ] **Step 4: Write Bento Grid layout**

```css
/* ========== Bento Grid ========== */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.bento-card {
  padding: 28px;
  border-radius: 20px;
  background: rgba(30, 41, 59, 0.3);
  border: 1px solid rgba(51, 65, 85, 0.3);
  transition: all 0.3s ease;
}

.bento-card:hover {
  border-color: rgba(99, 102, 241, 0.3);
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.08);
}

.bento-col-2 { grid-column: span 2; }
.bento-row-2 { grid-row: span 2; }

@media (max-width: 1023px) {
  .bento-grid { grid-template-columns: repeat(2, 1fr); }
  .bento-col-2 { grid-column: span 2; }
}

@media (max-width: 639px) {
  .bento-grid { grid-template-columns: 1fr; }
  .bento-col-2 { grid-column: span 1; }
  .bento-row-2 { grid-row: span 1; }
}
```

- [ ] **Step 5: Write Testimonials + Pricing card styles**

```css
/* ========== Testimonials ========== */
.testimonial-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  border: 1px solid #E2E8F0;
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  box-shadow: 0 12px 40px rgba(99, 102, 241, 0.08);
  transform: translateY(-4px);
}

/* ========== Pricing ========== */
.pricing-card {
  padding: 32px;
  border-radius: 20px;
  background: rgba(30, 41, 59, 0.3);
  border: 1px solid rgba(51, 65, 85, 0.3);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.pricing-card:hover {
  border-color: rgba(99, 102, 241, 0.3);
}

.pricing-recommended {
  background: rgba(30, 41, 59, 0.5);
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 0 40px rgba(99, 102, 241, 0.1);
  transform: scale(1.03);
}

@media (max-width: 767px) {
  .pricing-recommended { transform: none; }
}
```

- [ ] **Step 6: Write FAQ accordion + scroll reveal + reduced motion**

```css
/* ========== FAQ ========== */
.faq-answer {
  display: none;
  border: 1px solid rgba(51, 65, 85, 0.3);
  border-top: none;
  border-radius: 0 0 12px 12px;
  background: rgba(30, 41, 59, 0.2);
}

.faq-item.active .faq-answer {
  display: block;
}

.faq-item.active .faq-chevron {
  transform: rotate(180deg);
}

.faq-item.active .faq-question {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  border-color: rgba(99, 102, 241, 0.3);
}

/* ========== Scroll Reveal Animation ========== */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ========== Reduced Motion ========== */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; }
}
```

- [ ] **Step 7: Verify CSS saves correctly**

Expected: File `D:\empty3\style.css` created with all styles, no syntax errors.

---

### Task 3: JavaScript — Chat Animation, Scroll Reveal, FAQ Accordion, Mobile Menu

**Files:**
- Create: `D:\empty3\script.js`

**Interfaces:**
- Consumes: HTML element IDs from Task 1 (`#chat-body`, `#typing-msg`, `#ai-response`, `#faq-container`, `#mobile-menu-btn`, `#mobile-menu`)
- Produces: JS loaded by `<script src="script.js"></script>` in index.html

- [ ] **Step 1: Write chat preview typing animation**

```javascript
// ========== Chat Preview Animation ==========
document.addEventListener('DOMContentLoaded', () => {
  const chatBody = document.getElementById('chat-body');
  const typingMsg = document.getElementById('typing-msg');
  const aiResponse = document.getElementById('ai-response');
  
  if (!chatBody || !typingMsg || !aiResponse) return;
  
  function startChatAnimation() {
    typingMsg.style.display = 'flex';
    aiResponse.style.display = 'none';
    
    // After 2s of typing, show response
    setTimeout(() => {
      typingMsg.style.display = 'none';
      aiResponse.style.display = 'block';
      aiResponse.style.animation = 'none';
      aiResponse.offsetHeight; // trigger reflow
      aiResponse.style.animation = 'msg-enter 0.3s ease-out';
    }, 2000);
    
    // Loop after 7s
    setTimeout(startChatAnimation, 7000);
  }
  
  // Initial delay then loop
  setTimeout(startChatAnimation, 1500);
});
```

- [ ] **Step 2: Write scroll reveal using Intersection Observer**

```javascript
// ========== Scroll Reveal ==========
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.bento-card, .step-card, .testimonial-card, .pricing-card, .faq-item');
  
  // Add .reveal class to each
  revealEls.forEach(el => el.classList.add('reveal'));
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });
  
  revealEls.forEach(el => observer.observe(el));
})();
```

- [ ] **Step 3: Write FAQ accordion logic**

```javascript
// ========== FAQ Accordion ==========
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isActive = item.classList.contains('active');
    
    // Close all
    document.querySelectorAll('.faq-item.active').forEach(el => {
      el.classList.remove('active');
    });
    
    // Open clicked (if it wasn't already)
    if (!isActive) item.classList.add('active');
  });
});
```

- [ ] **Step 4: Write mobile menu toggle**

```javascript
// ========== Mobile Menu ==========
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  
  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}
```

- [ ] **Step 5: Verify JS saves correctly**

Expected: File `D:\empty3\script.js` created with all functions, no syntax errors.

---

### Task 4: Final Verification

**Files:**
- Read: `D:\empty3\index.html`
- Read: `D:\empty3\style.css`
- Read: `D:\empty3\script.js`

**Interfaces:**
- Consumes: all three files from Tasks 1-3

- [ ] **Step 1: Verify all links and resources**

Check that:
- `index.html` references `style.css` and `script.js` paths are correct (relative, same directory)
- Google Fonts links load correctly
- Tailwind CDN script is present
- All section IDs match nav anchor hrefs (`#features`, `#how-it-works`, `#pricing`, `#cta`)

- [ ] **Step 2: Verify responsive structure**

Check for:
- `lg:grid-cols-2` on hero → stacks on mobile
- `md:grid-cols-3` on testimonials → 1 col on mobile
- `md:grid-cols-3` on pricing → 1 col on mobile
- `md:flex` navigation → `hidden` on mobile + hamburger button

- [ ] **Step 3: Verify accessibility basics**

Check for:
- `aria-label` on mobile menu button
- Semantic HTML: `<nav>`, `<section>`, `<h1>-<h2>`, `<footer>`
- `prefers-reduced-motion` media query in CSS

- [ ] **Step 4: Open in browser to verify visuals**

Run: `start "" "D:\empty3\index.html"` (Windows)
Expected: Browser opens with full landing page visible, chat animation running, all sections rendering.

- [ ] **Step 5: Commit**

```bash
cd "D:\empty3"
git init
git add -A
git commit -m "feat: add AI Customer Support landing page

- 8-section single-page design with AI chat preview demo
- Dark/light hybrid with Indigo + Emerald palette
- Glassmorphism chat widget with typing animation
- Bento grid features layout
- Scroll reveal, FAQ accordion, responsive design

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

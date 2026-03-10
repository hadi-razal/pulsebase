# PulseBoard — Employee Wellbeing Intelligence SaaS

> The world's first AI-powered employee **energy & psychological safety** platform. Predict burnout 30 days before it happens.

---

## What is PulseBoard?

PulseBoard is a rare SaaS in the HR-tech space: it doesn't track tasks or projects — it tracks **human energy**. Unlike standard productivity or performance tools, PulseBoard focuses on:

- **AI Burnout Prediction** — 47 behavioral signals, 30-day early warning
- **Focus Time Guard** — Protects deep work hours from meeting creep
- **Psychological Safety Score** — The #1 predictor of team performance
- **Meeting Load Analysis** — Quantifies the real cost of too many meetings
- **Wellbeing ROI Reports** — Shows leadership how culture investments pay off

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Framework  | **Next.js 14** (App Router)       |
| Styling    | **Tailwind CSS**                  |
| Charts     | **Recharts**                      |
| Icons      | **Lucide React**                  |
| Language   | **TypeScript**                    |
| Animation  | Framer Motion (optional)          |

---

## Project Structure

```
PulseBoard-SaaS/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles + custom utilities
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard (charts, KPIs, alerts)
│   ├── team/
│   │   └── page.tsx          # Team health & member profiles
│   ├── focus/
│   │   └── page.tsx          # Focus tracker & cognitive depth
│   └── analytics/
│       └── page.tsx          # ROI analytics & trend reports
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Landing page navbar
│   │   ├── Sidebar.tsx       # App sidebar with navigation
│   │   └── Footer.tsx        # Landing page footer
│   └── sections/
│       ├── HeroSection.tsx   # Hero with fake dashboard preview
│       ├── StatsSection.tsx  # Social proof numbers
│       ├── FeaturesSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── TestimonialsSection.tsx
│       ├── PricingSection.tsx  # Toggle monthly/annual pricing
│       └── CTASection.tsx
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## Getting Started

```bash
# 1. Navigate to the project
cd PulseBoard-SaaS

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

---

## Pages

| Route          | Description                                      |
|----------------|--------------------------------------------------|
| `/`            | Landing page (Hero, Features, Pricing, CTA)      |
| `/dashboard`   | Main app dashboard with live charts & alerts     |
| `/team`        | Team health heatmap & individual member profiles |
| `/focus`       | Cognitive depth tracker & AI-optimized schedule  |
| `/analytics`   | ROI dashboard & 6-month trend analysis           |

---

## Design System

- **Color palette**: Dark background (`#0a0a0f`) + Brand green (`#22c55e`)
- **Glass morphism** cards throughout the app
- **Gradient text** for emphasis
- **Glow effects** on key interactive elements
- **Custom scrollbar** matching brand colors
- **Animated background** gradient shifts

---

## Why PulseBoard is Rare

Most HR tools in this space (Lattice, Culture Amp, 15Five) focus on **performance management** or **engagement surveys**. PulseBoard is different:

1. **Proactive, not reactive** — AI warns you weeks before issues surface
2. **Energy-based, not task-based** — Tracks human capacity, not ticket velocity
3. **Privacy-first** — Individual data aggregated; managers see trends, not surveillance
4. **Quantifies ROI** — Dollar-value impact on retention, focus, and sick days
5. **Focus protection** — Actively blocks calendar time, not just reports on it

# No Empty Cup (NEC) — Premium Membership & Wellness Booking Platform

An editorial luxury wellness membership club and independent practitioner booking platform built for the United Kingdom market.

## ✨ Highlights
- **Cinematic Homepage**: Looping ambient wellness video hero, Cormorant Garamond editorial typography, philosophy narrative, and interactive practitioner showcase.
- **Independent Practitioner Network**: 8 verified practitioners across London, Bath, Edinburgh, Cambridge, and Surrey with independent schedules.
- **Membership Eligibility Gate**: Enforces booking authorization across all states (`ACTIVE`, `PAST_DUE`, `CANCELLED`, `EXPIRED`, `PENDING`).
- **Interactive Multi-Step Booking**: Month-navigating calendar, live slot reservation, and instant slot-locking that prevents double bookings.
- **Complete Portal Ecosystem**:
  - **Member Portal**: Sarah Mitchell demo persona, upcoming sessions, cancellation with slot release, membership & billing management, notification centre with 24h reminder simulation.
  - **Provider Portal**: Olivia Hart demo persona, weekly schedule management (add/remove slots, toggle working days with real-time public synchronization), appointment completion, and profile editor.
  - **Administration Suite**: 8 real-time platform KPIs, Recharts data visualisations (growth, modality demand, payment health), member search and status override, provider toggle, and booking management.
  - **Demo Control Centre**: Floating bottom-right panel to simulate payment failures, payment recoveries, member status overrides, and system resets.
  - **Production Architecture Explainer**: Interactive modal explaining the commercial integration with Stripe, authoritative membership ledgers, and third-party scheduling APIs.

## 🛠️ Tech Stack
- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- React Router v7
- Lucide React
- Recharts
- Canvas Confetti

## 🚀 Local Development
```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run automated PRD scenario verification
node --experimental-strip-types test-scenarios.mjs

# Build for production
npm run build
```

## 🌐 Netlify Deployment
This repository is pre-configured for seamless Netlify deployment with:
- `netlify.toml` configuring the build command (`npm run build`), publish directory (`dist`), and SPA redirect rules.
- `public/_redirects` ensuring direct URL access and page refreshes work smoothly without 404 errors.

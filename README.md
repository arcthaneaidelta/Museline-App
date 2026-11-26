# Honest Victor
## Premium Interactive Handyman Booking & Property Maintenance Platform (California, USA)

> **"Good homes deserve honest care."**  
> A high-fidelity, frontend-only interactive product demonstration built for Honest Victor, showcasing unified digital customer booking, ongoing property maintenance subscriptions, custom project estimates, and operational business administration.

---

### 🌟 Project Architecture

The application provides three seamlessly connected experiences powered by a shared, persistent global state (`Zustand` with `localStorage` persistence):

1. **Public Marketing Website**
   - **Cinematic Landing Page (`/`)**: Autoplaying residential video backdrop, asymmetrical editorial layout, pointer-responsive floating booking preview, trust strip, 6 distinctive service cards, interactive service discovery, 3-step editorial guide, recurring care plans promo, custom estimates teaser, property care philosophy, and responsive brand footer.
   - **Service Catalog (`/services`)**: Category filtering, real-time search, transparent starting pricing, and direct booking CTAs.
   - **Service Detail Pages (`/services/:slug`)**: Dynamic pages for all trade services (Plumbing, Electrical, Handyman, Carpentry, Painting, Maintenance, Smart Home, Drywall) with inclusions, service expectations, FAQs, and preselected booking CTAs.
   - **Maintenance Plans (`/maintenance-plans`)**: Monthly/Annual pricing toggle with automatic discount calculations, Essential Care, Home Plus, and Complete Care tier comparison, and one-click simulated subscription activation.
   - **About Us (`/about`)**: Story of Honest Victor, craftsmanship philosophy, and California regional coverage hubs.
   - **Contact (`/contact`)**: Interactive inquiry form, California office placeholders, and dispatch hours.

2. **Customer Portal**
   - **Authentication (`/login`, `/register`)**: Simulated auth with field validation, password visibility toggle, forgot password simulation, and 1-click demo login buttons.
   - **Overview Dashboard (`/portal`)**: Personalized morning greeting, summary metric cards, prominent upcoming appointment card with functional **Reschedule** and **Cancel** actions, live activity feed, and quick action shortcuts.
   - **5-Step Interactive Booking Journey (`/portal/book`)**:
     - *Step 01 — Select Service*: Search, category filters, and live starting price preview.
     - *Step 02 — Property Details*: Select existing California residence or add new property inline.
     - *Step 03 — Describe the Work*: Problem scope, additional instructions, and multi-photo upload with browser thumbnail previews.
     - *Step 04 — Date & Time*: Interactive month navigator and selectable 2-hour arrival windows with availability states.
     - *Step 05 — Review & Confirm*: Complete itemized summary, payment choice ("Pay after service" vs. "Simulated online payment"), processing animation, unique demo reference generation (`HV-2026-XXXX`), celebratory confetti, and automatic synchronization with the admin operations suite.
   - **Service Request Tracking (`/portal/requests`, `/portal/requests/:id`)**: Status progression timeline (*Submitted → Under Review → Confirmed → Technician Assigned → In Progress → Completed*), assigned lead technician profile, and property notes.
   - **Custom Estimates (`/portal/estimates`)**: Request custom estimates for non-standard projects (pergolas, remodels) with photo uploads; inspect admin-prepared itemized estimates (Labor, Materials, Costs, Discount, Total) with functional **Accept** and **Decline** actions.
   - **Property Portfolio (`/portal/properties`)**: Add, edit, remove, and set default California residences.
   - **Maintenance Subscriptions (`/portal/maintenance`)**: Active plan details, member discounts, renewal dates, and simulated cancellation.
   - **Payments & Invoices (`/portal/payments`)**: Transaction ledger with Paid/Pending/Refunded badges and a printable invoice modal (`INV-2026-XXXX`).
   - **Profile Settings (`/portal/profile`)**: Update customer contact information and access instructions.

3. **Administrative Operations Suite**
   - **Overview Dashboard (`/admin`)**: Operations KPIs (Total Customers, Active Bookings, Pending Estimates, Monthly Revenue), Recharts Revenue Trajectory chart, service distribution breakdown, incoming bookings quick actions, and live operations log.
   - **Customer Directory (`/admin/customers`)**: Search, filter, inspect full customer dossier (properties, booking history, subscriptions, payment records), and add customers.
   - **Services & Pricing Management (`/admin/services`)**: Add, edit, activate/hide, and delete services. **Live price editor** instantly propagates across public hero, catalog, and booking flow!
   - **Booking Management (`/admin/bookings`)**: Dual **Table** and **Interactive Calendar** views (December 2026 dispatch schedule), status filters, reassign technician, and reschedule modal.
   - **Operational Work Orders (`/admin/work-orders`)**: Track work orders (`WO-40XX`), priority levels (*Low, Normal, High, Urgent*), status dropdowns (*New, Assigned, Scheduled, In Progress, Completed, On Hold*), and auto-saving internal notes.
   - **Technician Roster (`/admin/technicians`)**: Field specialist directory (Marco Silva, David Chen, Carlos Ramirez, Liam Vance, Elena Rostova, Marcus Brody), duty availability switcher (*Available, Busy, Off Duty*), active jobs count, ratings, and profile inspection.
   - **Estimate Preparation (`/admin/estimates`)**: Review customer scope descriptions and uploaded photos; interactive calculator formulating Labor, Materials, Additional costs, and Discounts to generate proposals that instantly appear in the customer portal.
   - **Subscription Management (`/admin/subscriptions`)**: Membership ledger, billing cycles, and status tracking.
   - **Financial Ledger (`/admin/payments`)**: Transaction logs with status toggles and invoice generation.
   - **Settings & Demo Controls (`/admin/settings`)**: Company profile, California service hubs, and **Reset Demo Data** button.

---

### 🎨 Visual & Design System

- **Palette**: Warm Porcelain (`#F7F6F1`), Soft Ivory (`#F0EFE8`), Pure White (`#FFFFFF`), Deep Forest (`#344D3B`), Muted Sage (`#718574`), Light Sage (`#E7EDE5`), Warm Sand (`#E9E2D5`), Muted Clay (`#B77F67`).
- **Typography**: Headings set in *Playfair Display*, body and numbers set in *Manrope* with tabular numerals.
- **Branded Loading Experience**: Warm ivory background with an animated vector house drawing, hearth illumination, and tagline transition ("*Making home care feel effortless.*").
- **Universal Demo Switcher Bar**: Unobtrusive floating bar allowing instant toggling between Public Site, Customer Portal (Alex Mercer), and Admin Suite (Victor Vance), plus one-click triggers for all 5 PRD cross-module scenarios.

---

### 🚀 Running the Project Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build
```

Development server runs on: `http://localhost:5173`

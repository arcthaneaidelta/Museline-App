# MUSELINE — Creator Economy Platform (v1.0)
### *Where Creativity Finds Its Community*

MUSELINE is a premium creator subscription and membership demonstration platform combining the editorial aesthetic of a luxury lifestyle publication with a mature consumer subscription application, private creator circles, and double-entry treasury ledgers.

---

## 🚀 Live Netlify Deployment

This repository is pre-configured for automated one-click deployment on [Netlify](https://www.netlify.com/):

- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **SPA Routing:** Configured via `netlify.toml` and `public/_redirects` (200 rewrite to `/index.html`)
- **Node Environment:** Node.js v20+

### Deploy to Netlify
1. Log in to [Netlify](https://app.netlify.com/).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select **GitHub** and authorize access to `arcthaneaidelta/Museline-App`.
4. The build settings will be automatically detected from `netlify.toml`:
   - **Base directory:** (leave empty / root)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy Museline-App**.

---

## 🎨 Visual Identity & Architecture

- **Canvas & Surface:** Warm ivory (`#F7F5F0`) and neutral tactile surfaces (`#EAE5DB`).
- **Forest Tone:** Deep dark forest (`#263A35` & `#1C2B27`) for high-contrast typography.
- **Accents:** Muted champagne (`#C9AD84`), sage (`#B7C4B4`), and clay (`#B77C68`).
- **Typography:** `DM Serif Display` + `Manrope` + `DM Sans`.
- **Performance:** Dynamic route code-splitting via `React.lazy` and `Suspense`. Main bundle < 453 kB (137 kB gzip).

---

## 👥 Three Explorable Personas

Switch instantly using the top navigation **Persona Switcher** without logging in:

1. **Alex Morgan (`Subscriber Persona`)**: Browse feed, follow creators, join memberships, test card decline/recovery, exchange direct messages.
2. **Sofia Bennett (`Creator Persona`)**: Fine art portrait photographer in Lisbon & New York ($18,420 MRR, 2,486 subscribers). Publish exclusive monographs, edit tiers, and request wire payouts.
3. **Platform Administrator (`Admin Persona`)**: Operations command center with gross volume telemetry, creator KYC verification, moderation queue, and treasury payout approvals.

---

## 🧪 6 End-to-End Test Scenarios

Access the interactive walkthrough by clicking **"Interactive Scenarios"** in the top navigation:

- **Scenario A:** Subscriber joins creator Sofia Bennett ($12/mo Insider Tier) & unlocks restricted media.
- **Scenario B:** Creator publishes exclusive monograph -> immediately visible in subscriber feed.
- **Scenario C:** Creator requests payout disbursement -> Operator approves in Admin Treasury.
- **Scenario D:** Subscriber reports policy violation -> Admin reviews and removes content with audit log.
- **Scenario E:** Subscriber cancels membership -> triggers retention survey and updates MRR.
- **Scenario F:** Payment failure simulation with decline feedback and valid card retry.

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Preview build locally
npm run preview
```

---

© 2026 MUSELINE Technologies Inc. All rights reserved.

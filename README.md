# 🇫🇷 The French Travel — Bespoke Travel Concierge

> A premium, cinematic travel website for a bespoke France travel concierge service. Built with React, TypeScript, Vite, and Tailwind CSS, featuring a custom frame-by-frame 3D scroll animation.

---

## Business Overview

**The French Travel** is a luxury, bespoke travel concierge service specialising in private, fully-curated trips across France. Founded and operated by Marie, every itinerary is hand-crafted — not templated — around each client's vision, pace, and emotional goals.

### Services
- **Bespoke Trip Architecture** — Personalised itineraries built from scratch for each client
- **Private Concierge Access** — Direct 24/7 contact with Marie throughout your trip
- **Exclusive Partnerships** — Private access to châteaux, wine estates, art galleries & local guides
- **The French Roadbook** — A beautiful physical + digital travel guide delivered before departure

### Destinations
Paris · Normandy · Champagne · Provence · French Riviera · Loire Valley

### Pricing
A transparent **€300 design fee** covers all trip research, planning, and concierge outreach — with zero hidden commissions from properties or suppliers.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 + Vanilla CSS |
| Animations | Motion (Framer Motion) |
| 3D Background | Custom Canvas frame-by-frame animation (300 frames) |
| Icons | Lucide React |
| Fonts | DM Sans + Playfair Display (Google Fonts) |

---

## Running Locally

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## Project Structure

```
src/
├── components/
│   ├── canvas/BackgroundCanvas.tsx   # 3D scroll animation
│   ├── HomeView.tsx                  # Hero & testimonials
│   ├── DestinationsView.tsx          # Region cards
│   ├── ProcessView.tsx               # How it works
│   ├── Navigation.tsx                # Top nav bar
│   └── ...
├── data.ts                           # All site content & data
├── types.ts                          # TypeScript interfaces
└── index.css                         # Global styles & design system
```

---

*The French Travel — Crafted around you, not pulled from a brochure.*

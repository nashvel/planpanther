# PlanPanther

Public landing page and California floor-coatings Bid Storefront preview for **PlanPanther (`planpanther.pro`)**. Commercial flooring contractors browse California epoxy, urethane cement, polished concrete, and sealed concrete leads for free, then unlock PlanPanther's measured 6-part bid packages.

**Live site:** [https://planpanther.pro](https://planpanther.pro)

> **Scope note:** This repository is the **public landing page and storefront SPA** with static preview catalog data (`260000`–`260008`). Authenticated My Projects accounts, Stripe 3-month recurring billing, Monday 7 AM PT scheduled digests, Helper queues, Admin CRM, and Data-Import APIs belong to the separate Phase 2 backend/portal. See [docs/LANDING_PAGE_VISION.md](./docs/LANDING_PAGE_VISION.md) and [AGENT.md](./AGENT.md) before making changes.

## What the app includes

- **Marketing Landing Page (`/`):** Looping hero video backdrop, interactive sample package preview with 3D `Panther3DMascot`, *The Marketplace Difference* hover-audio showcase, *What You Unlock* `My Projects` browser preview, *How It Works* CA map video + 4 steps, *V1 Launch Trade Scope* 4-column grid, *Common Questions* preview, neutral gray *Testimonials* placeholder masonry, and tall editorial `SiteFooter` with socials (rendered on `/` only).
- **California Bid Store (`/store`, `/projects`):** Dedicated full-width `StoreHeader`, enlarging `ProjectSearchModal` (`/` or `Cmd/Ctrl+K`), sidebar-free editorial `Home` tab with ranked `1`–`4` glossy-hover cards and curated shelves, general browse tabs (`All Bids`, `Free Bid`, `Ready Now`, `48-Hr Queue`, `Prevailing & Union`, `Private Commercial`), pinned `Categories` sidebar with bespoke `16×16` monochrome SVG icons, Gallery/Table switcher, and a dedicated `Services` tab for subscriber-only *Process my project* & *Job-walk plan and proposal*.
- **Routed Project Detail Modal (`/store/:code`, `/projects/:code`):** Opens with modal motion while keeping the real shareable URL and preserving underlying Store scroll position and filters. Features `Scope preview` + custom-icon `6 deliverables` File Vault (`PDF`, `PLAN`, `SPEC`, `CSV`, `DOC`, `ZIP`), plus Free Sample Bid `#260000` with blurred sign-in gates.
- **Pricing & Plan Estimator (`/pricing`):** Level 0 (`$0` browsing), Levels 1–3 (`$300` / `$500` / `$800` per month, 3-month terms, 1 credit per project), cash size tiers (`$150` Small / `$200` Medium / `$275` Large), interactive monthly savings estimator, and `PlanAgreementModal`.
- **Full FAQ (`/faq`), Saved Searches & Services Preview (`/start`), Sign-In Preview (`/signin`), and Legal Pages (`/privacy`, `/terms`, `/cookies`).**
- **Bilingual Storefront (`?lang=en` / `?lang=es`) & Light/Dark Theme (`html[data-theme="dark"]`).**

## Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- Three.js (`Panther3DMascot`), GSAP + ScrollTrigger (`AnimatedContent`, `BlurHighlight`)
- Custom History API routing in `src/App.tsx` (no React Router)
- Zero external icon libraries (all SVGs live in `src/components/Icons.tsx` and `src/components/StoreCategoryIcons.tsx`)

## Run locally

**Prerequisites:** Node.js 20+ and npm.

```powershell
npm install
npm run dev
```

The dev server listens on [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |

Optional environment variables live in `.env.example`. Copy that file to `.env.local` if you want analytics, search-console verification, or an error beacon. The storefront runs without them.

## Routes

| Path | Page |
|---|---|
| `/` | Marketing landing page (only route with `SiteFooter`) |
| `/store`, `/projects` | California Bid Store (`Home`, browse tabs + pinned `Categories`, `Services`) |
| `/store/:code`, `/projects/:code` | Routed project detail modal (`260000`–`260008`, including `#260000` free sample preview) |
| `/pricing` | Credit subscription levels, cash tiers, and plan estimator |
| `/faq` | Full 4-topic FAQ directory |
| `/start` | Saved search (`>= 75 mi` radius) and subscriber services preview |
| `/signin` | Sign-in preview modal over the landing page |
| `/privacy`, `/terms`, `/cookies` | Bilingual legal & draft data-policy pages |

## Project layout

```
src/
  App.tsx                     Routing, SEO metadata, routed detail modal, layout shell
  main.tsx                    App bootstrap, analytics, service worker
  components/                 Landing sections, Store workspace, modals, custom SVG icons
  context/LanguageContext.tsx Bilingual EN/ES provider & UI chrome strings
  context/ThemeContext.tsx    System / Light / Dark html[data-theme] state
  data/data.json              English storefront copy and sample catalog (260000-260008)
  data/data.es.json           Spanish storefront copy (strict 1:1 parity)
  config/brand.ts             Centralized brand, phone, logos, and v1 launch flags
  lib/                        Cookie consent and optional analytics
  index.css                   Design tokens, dark theme, glass utilities, animations
public/                       Local images, videos, PWA files, SEO & LLM discovery files
docs/LANDING_PAGE_VISION.md   Canonical public storefront vision distilled from client PDF
docs/MARKETPLACE_SPEC.md      Locked v1 decisions & Phase 2 backend hand-off checklist
AGENT.md                      Mandatory rules & drift guardrails for AI coding agents
```

## Launch scope (V1)

Locked to **California commercial floor coatings** (architected to expand to additional Division 09 trades and regions later):

- **Epoxy (`EPX`)**
- **Urethane Cement (`UC`)**
- **Polished Concrete (`PC`)**
- **Sealed Concrete (`SC`)**

Saved searches enforce a **75-mile minimum radius** and target **Monday 7 AM Pacific** weekly digests.

## Deploy

Production is a static Vite build. `vercel.json` handles SPA rewrites, `www` -> apex redirect, and security headers. `public/_redirects` and `public/_headers` cover Netlify-style hosts.

```powershell
npm run build
```

## Current storefront limits (Phase 2 backend scope)

- Static preview catalog (`260000`–`260008`) bundled in `data.json` / `data.es.json`
- No live authentication, Stripe recurring checkout, credit ledger, or private file download links yet
- `SignInModal`, `PlanAgreementModal`, and `/start` forms operate as UI previews
- Testimonial cards in `TestimonialsSection.tsx` use explicitly labeled placeholder slots until verified pilot contractor quotes are supplied
- Formal legal review of the draft Plan & Spec Sharing / Subscription Terms in `LegalPages.tsx` is required before taking live payments

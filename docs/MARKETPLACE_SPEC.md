# PlanPanther Marketplace: Scope Lock & Phase Status

> **Canonical Product Vision:** See [docs/LANDING_PAGE_VISION.md](./LANDING_PAGE_VISION.md) for the full landing-page & public storefront specification extracted from the client's 10-page Product Vision PDF.
> **Engineering Rules:** See [AGENT.md](../AGENT.md).

---

## 1. Locked v1 Launch Decisions

| Dimension | Locked v1 Baseline | Notes |
|---|---|---|
| **Launch Trade Scope** | **California floor coatings only:** Epoxy (`EPX`), Urethane Cement (`UC`), Polished Concrete (`PC`), Sealed Concrete (`SC`) | Schemas remain extensible for future CSI Division 09 trades without breaking URLs or data structures. |
| **Launch Geography** | **Statewide California** (NorCal, Central Valley, SoCal) | Saved searches enforce a **minimum 75-mile radius** from a ZIP code or city. |
| **Bilingual EN / ES Scope** | **Public storefront EN/ES parity in v1**; **Portal & Admin EN-first** | Public routes maintain strict `?lang=en\|es` parity via `src/data/data.json` + `src/data/data.es.json`. |
| **TMC Invite Visibility** | **Internal intake source only** | Never brand or expose TMC publicly on the storefront or marketing copy. |
| **Domain & Brand Status** | **`PlanPanther.pro`** (provisional) | `PlanPanther.com` is taken; centralized in `src/config/brand.ts` (`BRAND`, `LAUNCH_FLAGS`). |

---

## 2. Phase 1 Storefront Resolution Summary

All legacy agency conflicts identified in Phase 0 have been resolved on the public storefront:

| Area | Legacy v2 Conflict | Resolved Storefront State |
|---|---|---|
| Business Model | Service agency ("no retainers, no contracts") | Self-serve California floor-coatings bid store (`/store`) with Level 1–3 3-month credit plans + cash tiers |
| Trade Scope | Broad 9-scope Division 09 flooring | Locked v1 4-scope California floor coatings (`EPX`, `UC`, `PC`, `SC`) |
| Project Codes | `PP-2601` style IDs | 6-digit numeric `YY####` codes (`260000`–`260008`, including `#260000` free sample preview) |
| Turnaround Rule | "24–48 hour turnaround" | Processed = instant download; unprocessed = 48 hours, blocked within 2 days of bid due |
| Geography & Radius | Northern CA / 100-mi Livermore circle | Statewide California (NorCal, Central Valley, SoCal) + 75-mile minimum saved-search radius |
| SEO & AI Discovery | Legacy Division 09 agency metadata | Updated `index.html`, `public/llms.txt`, `public/llms-full.txt`, and `public/sitemap.xml` |

---

## 3. Pre-Launch Legal & Backend Hand-Off Checklist (Phase 2)

1. **Legal & Data Policy Review:** Formal counsel review of plan/spec sharing rights, third-party architect/owner copyright terms, 3-month non-cancellable subscription terms, and anti-scraping rules in `src/components/LegalPages.tsx` before taking live card payments.
2. **Backend Portal & Auth:** Live user accounts, Stripe 3-month recurring billing, credit ledger, My Projects private download URLs, Monday 7 AM PT scheduled digests, Helper/Admin queues, and Data-Import API belong to the Phase 2 backend repository/integration.
3. **Testimonials:** Replace the clearly labeled placeholder slots in `src/components/TestimonialsSection.tsx` with verified pilot California contractor quotes before full commercial launch.

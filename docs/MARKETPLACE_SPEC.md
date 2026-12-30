# PlanPanther Marketplace — Scope Lock & Architecture Spec (Phase 0)

> **Status:** Locked baseline for Phase 0 → Phase 1 transition  
> **Codebase:** `c:\Users\user\Documents\opensource\planpanther\version2`  
> **Last Updated:** December 28, 2026

---

## 1. Locked Launch Decisions (v1 Defaults)

| Dimension | Locked v1 Baseline Decision | Architectural Notes |
|---|---|---|
| **Launch Trade Scope** | **Floor coatings only in CA** — Epoxy, Urethane Cement, Polished Concrete, Sealed Concrete | Data models, filter schemas, and trade taxonomy must be architected to expand to additional CSI Division 09 trades (carpet tile, LVT, sheet vinyl, tile, rubber, hardwood, terrazzo) in later releases without breaking schemas. |
| **Launch Geography** | **California broadly** | Saved searches enforce a **minimum 75-mile radius** from a user's ZIP code or city. |
| **Bilingual EN / ES Scope** | **Public storefront EN/ES parity in v1**; **Portal & Admin EN-first** | Public marketing/storefront pages maintain strict `?lang=en\|es` parity (`data.json` + `data.es.json`). Authenticated contractor portal and internal admin UI launch in English first, with i18n-ready key structure. |
| **TMC Invite Visibility** | **Internal intake source only** | TMC invitations are ingested as an internal sourcing channel and are **not branded or exposed publicly** on the storefront or contractor-facing UI. |
| **Domain & Brand Status** | **`PlanPanther.pro`** (provisional) | `PlanPanther.com` is taken; brand name and/or domain may change prior to full commercial launch. All brand strings, phone numbers, domains, and logos are centralized in `src/config/brand.ts` (and inventoried for static SEO files in Phase 5). |

---

## 2. Known Conflicts: Current v2 Landing Page vs. Marketplace Vision

The current `version2` landing page was built as a full-scope Division 09 estimating service agency site. The following conflicts must be resolved systematically in Phases 1–5 (not in Phase 0):

| Area | Current v2 Landing Page | Marketplace Vision Target | Resolution Phase |
|---|---|---|---|
| **Business Model Positioning** | Service agency ("We source bids & prepare takeoffs for you") | Self-serve bid marketplace & storefront where contractors browse, filter, unlock/subscribe, and download bid packages | Phase 1–2 |
| **Contract & Pricing Terms** | Overflow banner explicitly says **"No retainers, no long-term contracts."** (`data.json` / `data.es.json`) | **3-month non-cancellable subscription terms** (with clear billing/renewal disclosures) | Phase 1 & Legal |
| **Trade Scope Messaging** | Broad Division 09 flooring (9 finish scopes: carpet tile, LVT, sheet vinyl, porcelain, epoxy, rubber, hardwood, terrazzo, wall base) | **CA Floor Coatings launch focus** (epoxy, urethane cement, polished concrete, sealed concrete) with extensible Division 09 taxonomy | Phase 1–2 |
| **Project Code Format** | 4-digit prefixed IDs (`PP-2601` – `PP-2608` in `data.json` / `data.es.json`) | **6-digit `YY####` numeric project codes** (e.g., `260001`, `260002`) | Phase 2 |
| **Turnaround vs. Bid Cutoff** | Promises **"24–48 hour turnaround"** on commercial plan sets | Enforces **48-hour / 2-day bid cutoff** before bid-due timestamp for takeoff/service requests | Phase 1–2 |
| **Intake Access (`/start`)** | Open public intake form (`/start`) allowing anyone to submit plans or request sourcing | **Subscriber-only services** (gated behind authenticated contractor subscription; public storefront directs to signup/subscription) | Phase 2–3 |
| **Geography & Radius** | Northern & Central CA with example 100-mile circle around Livermore / Tri-Valley (`CoverageAndPartner.tsx`) | **California broadly** with saved searches enforcing **minimum 75-mile radius** from contractor ZIP/city | Phase 1–2 |

---

## 3. Legal & Data Policy Gap (Flagged for Pre-Launch)

The site currently ships bilingual `/privacy`, `/terms`, and `/cookies` pages (`src/components/LegalPages.tsx`) covering:
- **California Consumer Privacy Act (CCPA / CPRA)**
- **Philippine Data Privacy Act (Republic Act No. 10173)**
- **GDPR principles** (consent, withdrawal, access/deletion rights)

> [!IMPORTANT]
> **Missing Policy Document — "Legal and Data Policy" (Plan & Spec Sharing Rights):**  
> The Marketplace vision requires an explicit **Legal and Data Policy** governing:
> 1. **Plan & Specification Download Rights:** Licensing, redistribution restrictions, and permitted internal estimating use of architectural drawings, finish schedules, and spec books downloaded through the marketplace.
> 2. **Third-Party Copyright & Plan-Room Provenance:** Disclaimers clarifying that architectural plans and specifications remain the intellectual property of the respective architects, owners, and general contractors.
> 3. **Subscription & Cancellation Terms:** Explicit disclosure of the **3-month non-cancellable subscription commitment**, auto-renewal rules, and refund policy (replacing the current "no contracts" positioning).
> 4. **Account-Sharing & Scraping Prohibitions:** Seat/company usage limits on downloaded GC bidder lists and bid packages.

This policy must be drafted/reviewed with legal counsel and integrated into `LegalPages.tsx` (and linked at signup/checkout) before opening paid subscriptions.

---

## 4. Phase 0 Guardrails

- Brand constants and launch flags live in `src/config/brand.ts`.
- Static SEO files (`index.html`, `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`, `public/robots.txt`, `vercel.json`, `public/_redirects`) remain untouched in Phase 0 and are inventoried for coordinated Phase 5 rebrand/marketplace SEO updates.

# PlanPanther Landing Page & Public Storefront Vision

> **Canonical Product Context for This Repository (`planpanther.pro`)**
> Distilled strictly from the client's 10-page **Plan Panther Marketplace: Product Vision** document for the **public landing page and storefront preview**. Read this before editing copy, pricing, store views, SEO metadata, or data files.

---

## 1. Repository Boundary: What This App Is (and Is Not)

This repository is the **public-facing marketing landing page and interactive Bid Storefront preview** for **PlanPanther (`planpanther.pro`)**.

- **IN SCOPE (Public Storefront & Portal Preview):**
  - Marketing landing page (`/`) explaining PlanPanther's measured bid-package model.
  - Public California Bid Store (`/store`, `/projects`) showing **free basic project info** and interactive package previews (`/store/:code`, `/projects/:code`), including 1 open sample bid (`#260000`) with blurred sign-in teaser gates.
  - Pricing & subscription estimator (`/pricing`) showing Level 0 browsing, Levels 1–3 credit subscriptions, cash size tiers, and the 3-month billing/credit agreement modal.
  - Common questions (`/faq`), Saved Search & Subscriber Services preview (`/start`), Sign-In preview modal (`/signin`), and legal pages (`/privacy`, `/terms`, `/cookies`).
  - Portal-connected previews (My Projects 6-part vault preview, Monday 7 AM PT weekly digest setup, subscriber service cards) clearly labeled as preview / account-gated where backend auth or checkout is not yet wired.
- **OUT OF SCOPE (Separate Future Portal / Helper / Admin Backend):**
  - Do **not** build or expose internal Helper measurement queues, Admin draft-publishing screens, Admin CRM/Relationships tables, bulk CSV/API import endpoints, live Stripe payment processing, or real user authentication in this static storefront repo.
  - **NEVER mention or brand "TMC"** anywhere in public copy, metadata, or UI. TMC project invitations are an internal sourcing channel only.

---

## 2. Core Product Positioning (Client Vision Truths)

- **Product:** Flooring subcontractors browse California project leads for **free**. What PlanPanther sells is its **processed work product**: measured plans, coatings report (PDF), spec summary, confirmed bidder list, organized project details, and downloadable project documents (where shareable).
- **Competitive Differentiator:** Comparable plan rooms (PlanHub, ConstructConnect, BuildingConnected) only list raw invitations/PDFs. None provides measured, summarized floor-coatings scope packages ready to price.
- **V1 Launch Market (Locked):**
  - **Trade scope:** Commercial floor coatings in California:
    1. **Epoxy (`EPX`)**
    2. **Urethane Cement (`UC`)**
    3. **Polished Concrete (`PC`)**
    4. **Sealed Concrete (`SC`)**
  - Architected so additional CSI Division 09 flooring trades and other states/regions can be added later without breaking schemas, **but public v1 messaging must stay focused on California floor coatings** (never market carpet tile, LVT, hardwood, terrazzo, or nationwide coverage as live v1 defaults).
  - **Geography:** Statewide California (**NorCal**, **Central Valley**, **SoCal**). Saved searches enforce a **minimum 75-mile radius** from a ZIP code or city.
- **Domain Status:** `PlanPanther.pro` is provisional (`PlanPanther.com` is taken); brand strings live exclusively in `src/config/brand.ts`.
- **Languages:** Public storefront maintains strict **English (`?lang=en`) and Spanish (`?lang=es`)** parity. Future authenticated portal/helper/admin screens are English-first.

---

## 3. Public Access Tiers (Visible to Visitors)

| Tier | Visible in Public App | What They Can Do |
|---|---|---|
| **Visitor (not logged in)** | Store list with free basic info + blurred teaser on `#260000` sample bid | Browse, filter, search, preview sample structure; prompted to sign in to reveal/unlock |
| **Free Account (Level 0, `$0`)** | Basic info + full packages they purchase + `#260000` free sample preview | Buy single projects at posted cash price (`$150/$200/$275`), save searches (75+ mi), receive Monday 7 AM PT weekly suggestions |
| **Subscriber (Level 1, 2, or 3)** | Same as Free Account + credit ledger & subscriber services | Unlock any eligible project for **1 credit** regardless of size, buy extra credits, request subscriber-only services (*Process my project* & *Job-walk plan and proposal*) |

*(Internal roles **Helper** and **Admin** exist in the backend product vision only and must not be surfaced in public navigation or copy.)*

---

## 4. Public Store Rules (Free Basic Info vs. Locked 6-Part Package)

### Free Basic Info (Visible to Everyone on Locked Listings)
- Project name and **6-digit numeric project code** (`YY####`, e.g. `260001`, restarting at `0001` each year)
- City, county, and state (**NEVER show exact street address** on locked listings)
- Project type (`New Construction`, `Tenant Improvement`, `Renovation`) and market sector
- Coating scopes included (`EPX`, `UC`, `PC`, `SC`)
- Bid due date and walkthrough date
- Wage type (`Private`, `Prevailing wage`, `Davis-Bacon`, `Union`)
- **Confirmed GC count only** (NEVER show GC company names or contacts on locked listings; always note *"Other GCs may also be bidding."*)
- Package status:
  - **Processed (`Ready now`)**: instant download, even within 2 days of bid due
  - **Not yet processed (`48-hr turnaround`)**: delivered within 48 hours after order, never later than 2 days before bid due
  - **Blocked (`Unavailable <= 2 days`)**: unprocessed projects within 2 days of bid due cannot be ordered
- Price: `1 credit` for subscribers, or posted cash price (`$150` Small, `$200` Medium, `$275` Large)

### Locked 6-Part Processed Package (What Buyers Unlock)
1. **Measured plans:** Floor areas by finish type and room, linear footage (cove base, joints, transitions), marked-up plan images
2. **Coatings report (PDF):** Quantities per scope with waste factor, material notes, joint-fill estimate
3. **Spec summary:** Spec source, finish legend and schedule, general requirements, per-scope notes, exclusions, prevailing wage status
4. **Bidder list:** Confirmed bidding GCs with company and contact info as available, updated as more invites arrive (*Other GCs may also be bidding*)
5. **Project details:** Full street address, owner and architect, walkthrough details, bid instructions
6. **Project documents:** Plans, specs, and addenda downloadable where PlanPanther has the right to share them

### After Purchase (Portal Continuity)
- Permanent access in **My Projects** for as long as the account exists.
- Addenda, due-date changes, and new confirmed bidders are added to the unlocked package at **no extra cost**, with website + email notifications.
- Downloadable as **1 combined PDF plus original-format files**.
- **Automatic Refund Rule:** If an unprocessed order cannot be delivered (project cancelled or documents unavailable), the credit or cash payment is refunded automatically and recorded in the credit ledger.

---

## 5. Exact Pricing, Subscription & Credit Rules (Version 1)

| Level | Credits / Month | Monthly Price | 3-Month Term Total | Effective Cost / Project | Extra Credit Price |
|---|---|---|---|---|---|
| **Level 0** | 0 (Browsing) | `$0` | None | Cash tiers (`$150–$275`) | Not available |
| **Level 1** | 2 | `$300` | `$900` | `$150` | `$130` |
| **Level 2** | 4 | `$500` | `$1,500` | `$125` | `$115` |
| **Level 3** | 8 | `$800` | `$2,400` | `$100` | `$100` |

### Mandatory Term & Credit Rules (Never Contradict These)
- **3-month non-cancellable terms:** First full month is charged at sign-up (no proration); subsequent months charge automatically by card on the **1st of each month**. Renewal can be cancelled up to **30 days before the renewal date**. Never write *"no contracts"* or *"cancel anytime"*.
- **Credit expiry (v1):** Subscription credits are granted on the 1st of each month (and at sign-up) and **expire at 11:59 PM Pacific on the last day of the month**. Unused credits **do not roll over**, **except** if a customer subscribes within the **last 10 days of a month**, up to **3 unused credits** from that first month roll over into month 2 (first month only).
- **Quarterly rollover is NOT in v1:** Do not advertise quarterly rollover or 20% carry-over fees as live features.
- **Extra credits:** Subscribers only, priced by level (`$130` / `$115` / `$100`), expire **1 month after purchase date**. The credit closest to expiring is always used first.
- **Cash prices (non-subscribers):**
  - **Small (`$150`):** Up to `20,000 sq ft`
  - **Medium (`$200`):** Over `20,000 sq ft` **and** multiple scopes
  - **Large (`$275`):** Over `100,000 sq ft` **and** multiple scopes
  - **Tier tie-breaker rule:** A project that meets only one condition of a tier falls into the tier below.

---

## 6. Subscriber-Only Client-Requested Services

Available to Level 1, 2, and 3 subscribers only. Standard cost is **1 credit**; extremely large requests (multiple buildings, many separate rooms, multiple scopes, and over `100,000 sq ft`) cost **2 credits**, confirmed with the subscriber before work starts. Turnaround is **48 hours** (never later than 2 days before bid due), with up to **2 rounds of corrections within 7 days of delivery**.

1. **Process my project:** Subscriber uploads plans, specs, or an invite link received elsewhere. PlanPanther delivers the full 6-part package privately in **My Projects** (not published to the Store unless the same project arrives through PlanPanther's own invites).
2. **Job-walk plan and proposal:** For site-walk projects without formal drawings, subscriber uploads photos of a hand-drawn sketch with measurements, site photos, and notes. PlanPanther delivers a clean digital floor plan with dimensions/areas/lengths plus a proposal template pre-filled with the subscriber's company info, scope, and quantities.

---

## 7. Saved Searches, Weekly Suggestions & Portal Notifications

- **Saved Searches:** Filter by scopes, California ZIP/city radius (**minimum 75 miles**), wage types, project types, and minimum days until bid due. Multiple saved searches supported in portal accounts.
- **Weekly Email:** Sent every **Monday at 7:00 AM Pacific** listing newly published matching projects sorted by bid due date, with basic info, credit/cash price, processed status, and (for subscribers) remaining monthly credits + month-end expiry date.
- **Portal Notifications (Website Bell + Email):**
  - Order delivered (Buyer)
  - Addendum, due-date change, or new confirmed bidders on an unlocked project (Buyers)
  - Bid due in 3 days on an unlocked project (Buyers)
  - Unused credits reminder 7 days and 1 day before expiry (Subscribers)
  - Payment failed or subscription renewing (Subscribers)

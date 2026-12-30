# AGENT.md — PlanPanther Engineering & Design Rules

> Mandatory operating manual for AI coding agents working on **PlanPanther (`planpanther.pro`)** — a commercial floor-coatings & Division 09 bid marketplace (CA launch: epoxy, urethane cement, polished concrete, sealed concrete; architected to expand to additional Division 09 trades). Follow every rule below so all future changes remain visually and architecturally consistent.

---

## Public Storefront Product Rules

Scan this section before editing public storefront copy, filters, or pricing display. Live strings live in `src/data/data.json` / `src/data/data.es.json`. Phase 0 locks live in `docs/MARKETPLACE_SPEC.md`. Keep brand strings in `src/config/brand.ts`.

### Before editing landing copy
1. CA floor coatings only: epoxy, urethane cement, polished concrete, sealed concrete.
2. No TMC branding or mentions on public pages.
3. Free vs locked fields: public views stay on the free-field list; package contents stay locked.
4. Exact prices: subscription, cash, and extra-credit amounts match the tables below.
5. 48h / 2-day cutoff: unprocessed work finishes in 48 hours and never later than 2 days before bid due.
6. EN/ES parity: update `data.json` and `data.es.json` together.

### Product model
- **Must** treat leads as free to browse. PlanPanther sells processed packages, not raw listings.
- **Must** differentiate vs PlanHub / ConstructConnect / BuildingConnected as measured, summarized scope packages.
- **Must** launch as CA floor coatings only, with models that can add more trades and regions later.
- **Must not** brand or mention TMC on public pages. TMC is an internal source only.

### Visitor path
- **Must** let visitors browse and filter for free, then prompt sign-up to unlock.
- **Must** keep sign-in as a Phase 2 preview modal.
- **Must** keep public pages EN/ES and usable on phones and tablets (contractors check leads in the field).
- Brand and domain may still change. **Must** keep those strings in `src/config/brand.ts`.

### Free public project fields
| Show on free public views | Never show on free public views |
|---|---|
| Name; 6-digit `YY####` code; city/county/state; project type; scopes; bid due; walkthrough; wage type; confirmed GC **count only**; processed status; price as `1 credit` or cash | Street address; GC names; processed package contents |

### Locked package preview
The locked preview **must** list these 6 deliverables:

| # | Deliverable |
|---|---|
| 1 | Measured plans |
| 2 | Coatings report PDF |
| 3 | Spec summary |
| 4 | Bidder list |
| 5 | Project details |
| 6 | Project documents |

After unlock, landing copy **may** state: permanent My Projects access; free addenda, due-date, and bidder updates; download as 1 PDF plus originals.

### Pricing (public pages must keep exact)
| Level | Credits | Monthly | 3-mo term | Per project | Extra credit |
|---|---|---|---|---|---|
| Level 1 | 2 | $300/mo | $900 | $150 | $130 |
| Level 2 | 4 | $500/mo | $1,500 | $125 | $115 |
| Level 3 | 8 | $800/mo | $2,400 | $100 | $100 |

| Cash tier | Price | Condition |
|---|---|---|
| Small | $150 | Up to 20,000 sq ft |
| Medium | $200 | Over 20,000 sq ft **and** multiple scopes |
| Large | $275 | Over 100,000 sq ft **and** multiple scopes |

- **Must** price 1 credit as unlocking any eligible size.
- A project that meets only one condition of a cash tier **must** drop a tier.
- **Must** keep 3-month non-cancellable terms; first month billed in full.
- Monthly credits **must** expire at 11:59 PM PT.
- A last-10-days signup **may** roll up to 3 credits into month 2.

### Fulfillment
- Processed packages **must** unlock instantly.
- Unprocessed orders **must** take up to 48 hours and never later than 2 days before bid due.
- Unprocessed projects inside 2 days of bid due **must** show Unavailable.

### Preview-only landing copy
Landing **may** preview these; do not implement them as live v1 product:

| Item | Landing may say |
|---|---|
| Subscriber services | Process my project; Job-walk plan and proposal; 1 credit standard, 2 if extremely large; up to 2 correction rounds within 7 days |
| Saved search / weekly email | Min 75-mile radius; Monday 7 AM Pacific |

### Future landing-adoptable notes (preview-only, not v1 promises)
- More Division 09 trades and regions later.
- Quarterly credit rollover is **not v1**. **Must not** advertise it on the landing or pricing page.
- Real accounts, checkout, My Projects, notifications, and saved-search emails are Phase 2+. Landing **may** describe them and **must** send users to the Phase 2 sign-in preview.

### Out of scope for this storefront workstream
Do not build: admin, helper tools, CRM/Relationships, draft/publish queues, duplicate-merge rules, data-import API, CSV import, Stripe, credit ledger internals, email-template settings, ownership/hosting accounts.

---

## 1. Tech Stack & Commands

- **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations & Effects:**
  - `gsap` + `ScrollTrigger` → `AnimatedContent.tsx` (scroll reveals) & `BlurHighlight.tsx` (key-phrase highlighter reveals)
  - HTML5 Canvas → `ClickSpark.tsx` (global click burst)
  - 60fps Pointer-tracked 3D → `RisingInk.tsx` (cursor-reactive 3D letter lift on major display headings)
  - Interactive 3D Glass Folder → `Folder.jsx` + `Folder.css` (Deliverables package showcase)
  - CSS Keyframes → `src/index.css` (floating Services backdrop shapes + 5-second interactive hover mini-showcases)
- **Icons:** **Zero external icon packages.** Never install or import `lucide-react`, Heroicons, or FontAwesome. All icons live as custom solid-filled SVGs (`fill="currentColor"`) in `src/components/Icons.tsx`.
- **Routing:** Native History API routing in `src/App.tsx` for Phase 1 (`/`, `/pricing`, `/projects`, `/projects/:code`, `/start`, `/signin`, `/privacy`, `/terms`, `/cookies`, `/404`). Router package migration is deferred to Phase 2 (authenticated portal/helper/admin routes).
- **Brand Config:** Centralize brand name, domain, phone, logos, and launch flags in `src/config/brand.ts` (`BRAND`, `LAUNCH_FLAGS`).
- **Mobile Scroll Lock:** Keep `src/hooks/use-body-scroll-lock.ts` and use it for mobile drawers (including the `/projects` filter drawer).

### Verification Commands (Required Before Finishing Any Edit)
```powershell
npm run lint    # tsc --noEmit (must pass with 0 errors)
npm run build   # vite build (must succeed cleanly)
```
> Note: `vite.config.ts` pre-bundles `['react', 'react-dom', 'react-dom/client', 'gsap', 'gsap/ScrollTrigger']`. If adding a new runtime package, update `optimizeDeps.include` and restart Vite with `--force` to avoid `504 (Outdated Optimize Dep)`.

---

## 2. Visual Direction & Design System

**Direction:** *"Estimator's drawing set"* — crisp, credible, and built for commercial flooring contractors (never generic "AI SaaS" purple gradients or stock hard-hat photos).

### Color Tokens (`src/index.css` — Always Use CSS Variables / Tailwind Tokens)
- **Light surfaces:** `--background` (`#F8FAFD`), `--card` (`#FFFFFF`), `--foreground` (`#0B121A`), `--muted-foreground` (`#465463`), `--border` (`#D3DCE4`), `--accent` (`#D7EFFF`)
- **Primary Brand Accent (Blue):** `--primary` (`#0071B6`) on light surfaces; `--primary-bright` (`#4BAEED`) on dark ink surfaces.
- **Dark Ink Surfaces (Black/Navy):** `--ink` (`#07101A`), `--ink-surface` (`#0D1926`), `--ink-foreground` (`#F2F6F9`), `--ink-muted` (`#A1B0BD`), `--ink-border` (`#1C2B3B`).
- **Third Accent (Drafting Highlighter Yellow):**
  - Light surfaces: `--highlight` (`#FEF08A`) / `--highlight-foreground` (`#0B121A`)
  - Dark ink surfaces: `--highlight-ink` (`#F4C430` @ 22%) / `--highlight-ink-foreground` (`#FDE68A`)
  - **Restraint rule:** Use Drafting Highlighter Yellow strictly for `<BlurHighlight />` key phrase marks, the rounded star backdrop behind the MacBook in `TakeoffWorkspace.tsx`, the right floating backdrop shape in `ServicesSection.tsx`, and the subtle `#F4C430` spark in `<ClickSpark />`—never for primary CTA buttons or form fills.
- **Division 09 Finish Palette:** `--finish-1` (CPT-1 `#1F86CD`), `--finish-2` (LVT-1 `#16BBBC`), `--finish-3` (PT-1 `#E7B643`), `--finish-4` (SV-1 `#E87045`), `--finish-5` (RF-1 `#9F7ED6`), `--finish-6` (EP-1 `#53BE70`). Reserve for takeoff visuals, finish badges, and service showcase accents.

### Typography
- **Display (`.display`):** `Barlow Condensed` (600, 700), uppercase, tight leading (`0.95`). Wrap all major H1/H2 section headlines in `<RisingInk />`. Never set long body copy in condensed caps.
- **Body:** `Barlow` (400, 500, 600), `16px` base.
- **Technical / Eyebrows (`.eyebrow`, `font-mono`):** `IBM Plex Mono` (`0.875rem` / `14px`, `font-weight: 600`, `letter-spacing: 0.12em`, uppercase) with `tabular-nums` for section eyebrows, finish codes (`CPT-1`, `LVT-1`), CSI numbers, SF/LF quantities, sheet numbers (`SHEET A-101`), and phone numbers.
- **Hand-drawn map notes only:** `Caveat` (600, 700) reserved strictly for the outside hand-sketched annotations on the Northern California coverage map.

### Shape, Icons & Depth
- **Global radius scale (`src/index.css`):** `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 20px`, `--radius-xl: 24px`, `--radius-2xl: 28px`. Keep all cards smoothly rounded (`rounded-lg`, `rounded-[22px]`, `rounded-[28px]`).
- **Shadows:** Reserve `--shadow-sheet` (`shadow-sheet`) for lifted paper/drafting sheets (Hero search bar, Sheet A-101 takeoff card, Service Area map card, Quote form sheet, active Services card).
- **Icons:** Render custom filled SVGs bare on surfaces—**never** wrap icons in tinted square boxes.

---

## 3. Data & Internationalization (i18n) Rules

- **Single source of truth for content:** Never hardcode user-facing copy inside JSX components.
  - English data: `src/data/data.json`
  - Spanish data: `src/data/data.es.json`
  - Shared UI chrome strings & provider: `src/context/LanguageContext.tsx` (`useLanguage()`)
- **Launch Trade & Geography Scope (`docs/MARKETPLACE_SPEC.md`):**
  - **Trades:** California floor coatings in v1 (**Epoxy**, **Urethane Cement**, **Polished Concrete**, **Sealed Concrete**), architected to expand to additional CSI Division 09 trades later.
  - **Geography:** Statewide California coverage (NorCal, Central Valley, SoCal); saved searches enforce a **minimum 75-mile radius** from a ZIP code or city.
  - **TMC Invites:** Internal sourcing channel only — never branded publicly.
- **Strict EN/ES parity on public storefront; EN-first on future portal/admin:** Whenever you add or edit public storefront copy (`/`, `/pricing`, `/projects`, `/projects/:code`, `/start`, `/signin`, legal pages) in `src/data/data.json`, you **must** update `src/data/data.es.json` (and `UI_LABELS` in `LanguageContext.tsx`, plus bilingual highlight arrays for any `<BlurHighlight />` usage). Authenticated portal, helper, and admin routes (Phase 2+) are EN-first.
- **Real local assets (never use external authenticated CDN URLs):**
  - Brand logo: `public/assets/aistudio/planpanther-logo-transparent.png` (preserve aspect ratio; never recolor).
  - Spokesperson cutouts: true RGBA transparent PNGs in `public/assets/spokesperson/` (`spokesperson_hero.png`, `spokesperson_steps.png`, `spokesperson_contact.png`). Never use opaque JPEGs with CSS mask hacks.
  - Service card illustrations: `public/assets/services/service_*.jpg` (1:1 colorful studio backdrops).
  - Division 09 material swatches: `public/assets/finishes/finish_*.jpg` (9 tactile flooring swatches).
  - Coverage map: `public/assets/maps/norcal-map.png` (zoom-7 ESRI World Street Map with exact Web Mercator hub coordinates).

---

## 4. Page Structure & Interactive Patterns

### Header (`Navbar.tsx`)
- Borderless frosted-glass blur (`backdrop-blur-xl` with soft bottom gradient mask), no hard bottom border.
- Hides smoothly on scroll down (`-translate-y-full`) and glides back on scroll up (`cubic-bezier(0.22,1,0.36,1)`).
- Action order on desktop: phone link → **Start a project** primary CTA → **`EN | ES` language switcher pinned at the far right edge**.

### Landing Page (`/`)
The landing path is free California floor-coatings leads, then unlock a measured package. Keep this order:

1. **`Hero.tsx`:** Uncluttered 55/45 split with `<RisingInk />` H1, `<BlurHighlight />` lead copy, `ProjectSearchBar` (search goes to `/projects`), single quiet pricing link, spokesperson cutout, and full-width 3-column bottom spec strip, followed by **The Bottleneck** + interactive MacBook Pro `TakeoffWorkspace`.
2. **`ServicesSection.tsx`:** One competitor comparison (PlanHub / ConstructConnect / BuildingConnected vs PlanPanther), then the four launch scopes (epoxy, urethane cement, polished concrete, sealed concrete). Do not restore the services carousel, hover mini-showcases, or a "more Division 09 trades next" expansion note.
3. **`DeliverablePreview.tsx`:** Dark ink section featuring the interactive 3D glass `<Folder />` (`color="#0071B6"`, `variant="glass"`, `mode="flap"`) synced with the six deliverable cards. Do not restore the subscriber-services banner.
4. **`ProcessAndFinishes.tsx`:** How it works — spokesperson + 4 numbered steps.
5. **`CoverageAndPartner.tsx`:** FAQ on credits, cash tiers, and the 48-hour / 2-day cutoff. If coverage is mentioned, one short line is enough: statewide California, saved searches use a minimum 75-mile radius. Do not restore the coverage map, hubs, or hand-drawn callouts. Process my project and Job-walk stay on `/pricing`, not in this FAQ.
6. **`TestimonialsSection.tsx`:** Remains hidden while `LAUNCH_FLAGS.showTestimonials` is false.
7. **`FinalCtaFooter.tsx`:** One browse action to `/projects`. A phone contact may stay. Do not re-pitch saved search or subscriber services. Shared `SiteFooter` follows.

Nav and footer keep Projects, Pricing, How it works, and FAQ. Do not restore a Services link to `#services`.

### Dedicated Pages
- **`/projects` (`ProjectSearchPage.tsx`):** Live searchable & filterable commercial flooring bid directory (pre-populated from Hero search params).
- **`/start` (`ProjectIntakePage.tsx`):** Dedicated dark-ink page housing the lifted white `BidRequestModal` Project Intake Sheet.

---

## 5. Motion & Accessibility Rules

- **Scroll reveals:** `<AnimatedContent />` (`distance` 40–70px, `duration` 0.75–0.85s, `once={true}`).
- **Key-phrase highlights:** `<BlurHighlight />` on lead paragraphs (light yellow on light surfaces, warm amber wash on dark ink).
- **Display headlines:** `<RisingInk />` on all H1/H2 `.display` section headings (`tone="dark"` on ink sections).
- **Global click feedback:** App root wrapped in `<ClickSpark sparkColor={['#0071B6', '#4BAEED', '#F4C430']} />`.
- **Accessibility:** Every animation **must** respect `prefers-reduced-motion: reduce`. Preserve visible `focus-visible` rings, semantic landmarks (`header`, `main`, `nav`, `footer`, one `h1` per view), and `aria-live="polite"` on interactive readouts.

---

## 6. Pre-Ship Checklist

- [ ] No hardcoded copy in JSX; `data.json` and `data.es.json` keys match 1:1.
- [ ] Zero external icon imports; all icons come from `src/components/Icons.tsx` and render bare (no tinted boxes).
- [ ] Blue (`#0071B6`) + Ink Black (`#07101A`) + Drafting Yellow (`--highlight`) palette respected consistently.
- [ ] All interactive flows work in both `EN` and `ES` across `/`, `/projects`, and `/start`.
- [ ] `npm run lint` (`tsc --noEmit`) passes with 0 errors and `npm run build` succeeds cleanly.

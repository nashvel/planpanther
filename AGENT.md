# AGENT.md: PlanPanther Landing Page & Storefront Rules

> **Mandatory operating manual for all AI coding agents and new sessions working on PlanPanther (`planpanther.pro`).**
> Before changing any product copy, pricing, store filters, or routes, read **[docs/LANDING_PAGE_VISION.md](./docs/LANDING_PAGE_VISION.md)** (the canonical landing-page spec distilled from the client's 10-page Product Vision PDF).

---

## 1. Repository Scope & Guardrails (Read First)

This repository is the **public marketing landing page and California Bid Storefront preview** only. It is a static React + Vite SPA with bundled preview catalog data (`260000`–`260008`). Live accounts, Stripe billing, My Projects file downloads, Monday 7 AM PT cron emails, Helper queues, Admin CRM, and Data-Import APIs belong to the separate Phase 2 portal/backend.

### Hard Rules: Do Not Break or Invent
1. **Locked V1 Trade Scope:** California **floor coatings only** (`Epoxy` / `EPX`, `Urethane Cement` / `UC`, `Polished Concrete` / `PC`, `Sealed Concrete` / `SC`). Never market carpet tile, LVT, sheet vinyl, porcelain, hardwood, rubber, terrazzo, or nationwide coverage as live v1 defaults.
2. **Never Expose Internal Sourcing or Backend Roles:** **NEVER mention "TMC"** publicly anywhere (copy, JSON, HTML, metadata). Never add Helper/Admin screens or Admin CRM directories to the public storefront.
3. **Never Contradict Client Pricing or Contract Terms:**
   - Level 0 (`$0` browsing), Level 1 (`$300/mo` · 2 credits · `$900/3-mo` · `$150/proj` · extra `$130`), Level 2 (`$500/mo` · 4 credits · `$1,500/3-mo` · `$125/proj` · extra `$115`), Level 3 (`$800/mo` · 8 credits · `$2,400/3-mo` · `$100/proj` · extra `$100`).
   - Cash tiers: Small `$150` (`<= 20k SF`), Medium `$200` (`> 20k SF` + multi-scope), Large `$275` (`> 100k SF` + multi-scope), tie-breaker drops one tier down.
   - **3-month non-cancellable terms** (cancel renewal up to 30 days before renewal). Never write *"no contracts"*, *"cancel anytime"*, or *"24–48 hour turnaround"*.
   - **V1 credit expiry:** Monthly credits expire at **11:59 PM Pacific** on the last day of the month. Unused credits **do not roll over**, except first-month sign-ups in the **last 10 days of a month** roll over up to **3 unused credits** into month 2. Do **not** advertise quarterly rollover as live in v1.
   - **Turnaround & 2-day cutoff:** Processed packages download instantly (even inside 2 days of bid due); unprocessed jobs take up to **48 hours** and are blocked (`Unavailable <= 2d`) within 2 days of bid due. Undeliverable orders auto-refund to the credit ledger.
4. **Protect Free Basic Info Rules on Locked Projects:** Never display exact street addresses, owner/architect names, or GC contact names on locked listings (`260001`–`260008`). Always include *"Other GCs may also be bidding."* Sample bid `#260000` is clearly labeled as a `$0` free sample preview with blurred sign-in gates for high-value fields.
5. **Honest Sample Data & Placeholders:** Never fabricate real contractor testimonials or real PII. Keep `(Sample)` / `(Muestra)` labels on preview GC contacts/addresses and placeholder markers in `TestimonialsSection.tsx` until verified pilot quotes arrive.
6. **Zero Em Dashes (`\u2014`):** Do not use em dashes in source code, JSON copy, HTML, CSS comments, or UI strings (R-02 anti-slop rule).
7. **Zero Decorative Dots (Hard Anti-Slop Ban):** NEVER add decorative colored dots, pulsing/ringed status dots, live-indicator dots, dot-prefixed pills/chips, or dot-grid backgrounds anywhere in the UI (cards, badges, rows, headers, footers, avatars, or modals). Use clean typography, crisp monochrome icons, or text labels instead.

---

## 2. Tech Stack & Required Verification Commands

- **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Motion:**
  - `three` (`Panther3DMascot.tsx`) for the interactive 3D panther mascot peeking above the sample package preview
  - `gsap` + `ScrollTrigger` (`AnimatedContent.tsx`, `BlurHighlight.tsx`)
  - HTML5 Canvas (`ClickSpark.tsx`) and pointer-reactive headings (`RisingInk.tsx`)
  - GPU-composited CSS animations (`src/index.css`) for routed detail modals, enlarging command search modal, header hover pill glide, and ranked Store Home hover numerals (all respecting `prefers-reduced-motion: reduce`)
- **Icons:** **Zero external icon packages.** Never install `lucide-react`, Heroicons, or FontAwesome. All UI icons live in `src/components/Icons.tsx` and Store category micro-outline SVGs (`16x16`, `strokeWidth="1.35"`) live in `src/components/StoreCategoryIcons.tsx`.
- **Routing:** Native History API routing in `src/App.tsx`:
  - `/` (Landing page; the **only** route rendering `SiteFooter`)
  - `/store` and `/projects` (Full-width California Bid Store with dedicated `StoreHeader`, sidebar-free `Home` tab, browse tabs with pinned `Categories` sidebar, and `Services` tab)
  - `/store/:code` and `/projects/:code` (Full-width routed modal detail view preserving underlying Store scroll & filters)
  - `/pricing` (Subscription levels, Plan Estimator, cash tiers, `PlanAgreementModal`)
  - `/faq` (Full 4-topic FAQ page)
  - `/start` (Saved search >= 75-mi radius + Subscriber Services preview)
  - `/signin` (`SignInModal` overlay over `/`)
  - `/privacy`, `/terms`, `/cookies`, `/404`
- **Brand Config:** Centralize brand name, domain, phone, logos, and `LAUNCH_FLAGS` in `src/config/brand.ts`.

### Required Checks Before Finishing Any Edit
```powershell
npm run lint    # tsc --noEmit (must exit 0)
npm run build   # vite build (must exit 0)
```

---

## 3. Design System & Theme Architecture

- **Theme System (CRITICAL):** Dark mode uses **`html[data-theme="dark"]`** CSS custom properties in `src/index.css` (managed by `src/context/ThemeContext.tsx`), **NOT** Tailwind `dark:` classes. Always style surfaces via semantic tokens (`bg-background`, `bg-card`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `border-border`, `text-primary`, `bg-success-surface`, `text-success`, `text-destructive`).
- **Color Palette (`src/index.css`):**
  - Primary Brand Blue: `--primary` (`#0071B6` light / `#4BAEED` dark accent)
  - Success / Free Bid CTA: Use fixed `#047857` (`hover:bg-[#065F46]`) with `#FFFFFF` text for solid green buttons (do not use `bg-success text-white` because `--success` flips to `#4ade80` in dark mode).
  - Dark Destructive: `--destructive: #f87171` in `html[data-theme="dark"]`.
  - Global Glass Variables: `--glass-bg`, `--glass-border`, `--glass-blur`, `--glass-saturate` for frosted pills, dropdowns, and `SignInModal` in dark mode.
  - Brand Logo: Always use `<BrandLogo variant="light" />`; it automatically preserves the blue panther in dark mode via `invert(1) hue-rotate(180deg) saturate(1.15)`.
- **Typography:** `Geist` (UI/body/headings) + `Geist Mono` (`font-mono`, `tabular-nums` for `#codes`, SF/LF, dates, and pricing) + `Caveat` (hand-drawn map annotations only).
- **Scrollbars:** Hidden globally via `src/index.css` while preserving full wheel, trackpad, touch, and keyboard scrolling. Never add `overflow-x: clip` to `body` (keep it on `html` only so `position: sticky` works reliably in Chromium).

---

## 4. Current Page & Component Map

### Marketing Landing Page (`/`)
- `Navbar.tsx`: Floating frosted header (stays flat at scroll `y = 0`, activates float only after scroll, smooth `.nav-glide-pill` hover pill, opens `ProjectSearchModal`).
- `Hero.tsx`: Looping estimator-desk video backdrop, interactive `TakeoffWorkspace` sample package preview with `Panther3DMascot` peeking cleanly in front of the top frame, followed by `MarketplaceDifferenceSection.tsx` (4 underlined links + hover-unmute/unhover-mute looping ad video `public/assets/marketplace/marketplace_difference.mp4`, no overlay mute/pause controls).
- `DeliverablePreview.tsx`: Light/theme-aware `My Projects` interactive browser preview (`6/6` deliverables + 3 CA sample packages) + editorial copy.
- `ProcessAndFinishes.tsx`: Centered white sheet with left full-bleed continuous looping CA leads video (`public/assets/marketplace/step1_ca_leads.mp4`, no pause button) + 3 stacked step cards (`STEP 02`–`STEP 04`).
- `ServicesSection.tsx`: Borderless 4-column V1 Launch Trade Scope grid (`EPX`, `UC`, `PC`, `SC`) linking to `/store?scope=...`.
- `CoverageAndPartner.tsx`: California coverage map + `Common questions` preview linking to `/faq`.
- `TestimonialsSection.tsx`: Neutral gray 3-column staggered masonry grid with `Show more` toggle, 5 locally saved Unsplash-licensed portraits (`public/assets/testimonials/avatar-1..5.jpg` + `LICENSE.md`), and explicitly labeled placeholder pilot quotes.
- `FinalCtaFooter.tsx`: Bottom CTA band + tall dot-free Kiro-style `SiteFooter` with 4 expanded bilingual columns + vertical `SOCIAL` icon column (**rendered on `/` only**).

### California Bid Store (`/store`, `/store/:code`)
- `StoreHeader.tsx`: Dedicated full-width sticky header (`Bid Store` / `Custom Services`, centered search pill opening `ProjectSearchModal` on click / `/` / `Cmd+K`, saved searches, EN/ES, Light/Dark, split `Plans | 1 credit` pill, `Sign in` or `×` close detail).
- `ProjectSearchModal.tsx`: Expanding command search modal (`search-modal-enlarge` / `search-modal-shrink`) with category tabs, discovery suggestions, `#260000` / `@NorCal` shortcuts, and live 4×2 thumbnail grid.
- `ProjectSearchPage.tsx`: Viewport-locked desktop workspace (`lg:h-screen lg:overflow-hidden`) with 8 general top tabs (`Home`, `All Bids`, `Free Bid`, `Ready Now`, `48-Hr Queue`, `Prevailing & Union`, `Private Commercial`, `Services`), sidebar-free `StoreHomeView` on `Home`, 2-card Subscriber Services view on `Services`, and pinned specific `Categories` sidebar (with `StoreCategoryIcons`) on browse tabs.
- `StoreHomeView.tsx`: Sidebar-free editorial discovery showcase with ranked `1`–`4` cards (glossy blue hover numerals) and curated horizontal shelves.
- `ProjectDetailPage.tsx`: Routed modal detail view (`App.tsx` `z-[60]`, preserving Store scroll & filters) featuring the photo `Scope preview` / custom-icon `6 deliverables` File Vault (`PDF`, `PLAN`, `SPEC`, `CSV`, `DOC`, `ZIP`), Free Sample Bid `#260000` blurred sign-in teaser gates, sticky right action rail, and 2×2 `Similar California packages` grid.

---

## 5. Data & Internationalization (i18n) Rules

- **Strict EN/ES Parity:** Every public copy change in `src/data/data.json` must be mirrored 1:1 in `src/data/data.es.json` (and shared labels in `src/context/LanguageContext.tsx`).
- **Local Assets Only:** Never link external authenticated CDN URLs or unverified external images. All media lives in `public/assets/`.

<!-- antislop:start -->
## 6. Anti-Slop Filter (`antislop` v4.1.10)

For any task that generates, edits, or reviews UI, web pages, user-facing copy, or code comments, read `.agents/skills/antislop/SKILL.md` (and load `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`, or `antislop-pixel` as needed) alongside the PlanPanther rules above. Follow its Two Usage Modes (`during` vs. `after` audit) and Delivery Gate.
<!-- antislop:end -->

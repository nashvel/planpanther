# AGENT.md — PlanPanther Engineering & Design Rules

> Mandatory operating manual for AI coding agents working on **PlanPanther (`planpanther.pro`)** — a commercial flooring estimating & CSI Division 09 quantity takeoff web application.

---

## 1. Tech Stack & Commands

- **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** `gsap` + `ScrollTrigger` (`AnimatedContent.tsx`), HTML5 Canvas (`ClickSpark.tsx`), CSS keyframes (`src/index.css`)
- **Icons:** **Zero external icon packages.** Do **not** install or import `lucide-react`, Heroicons, or FontAwesome. All icons live as custom solid-filled SVGs in `src/components/Icons.tsx`.
- **Routing:** Lightweight native History API routing in `src/App.tsx` (`/`, `/projects`, `/start`). Do not add a router dependency unless explicitly requested.

### Verification Commands (Run Before Finishing Any Edit)
```powershell
npm run lint    # tsc --noEmit (must pass with 0 errors)
npm run build   # vite build (must succeed cleanly)
```

---

## 2. Visual Direction & Design System

**Direction:** *"Estimator's drawing set"* — crisp, credible, and built for commercial flooring contractors (never generic "AI SaaS" purple gradients, glassmorphism clutter, or stock hard-hat photos).

### Color Tokens (`src/index.css` — Always Use CSS Variables / Tailwind Tokens)
- **Light surfaces:** `--background` (`#F8FAFD`), `--card` (`#FFFFFF`), `--foreground` (`#0B121A`), `--muted-foreground` (`#465463`), `--border` (`#D3DCE4`), `--accent` (`#D7EFFF`)
- **Brand accent (ONE primary hue):** `--primary` (`#0071B6`) on light surfaces; `--primary-bright` (`#4BAEED`) on dark ink surfaces.
- **Dark ink bands:** `--ink` (`#07101A`), `--ink-surface` (`#0D1926`), `--ink-foreground` (`#F2F6F9`), `--ink-muted` (`#A1B0BD`), `--ink-border` (`white / 14%`).
- **Division 09 Finish Palette:** `--finish-1` (CPT-1 `#1F86CD`), `--finish-2` (LVT-1 `#16BBBC`), `--finish-3` (PT-1 `#E7B643`), `--finish-4` (SV-1 `#E87045`), `--finish-5` (RF-1 `#9F7ED6`), `--finish-6` (EP-1 `#53BE70`). Reserve for takeoff visuals, finish badges, and service showcase accents.

### Typography
- **Display (`.display`):** `Barlow Condensed` (600, 700), uppercase, tight leading (`0.95`). Use for H1–H3 and display phone numbers only—never long body copy.
- **Body:** `Barlow` (400, 500, 600), `16px` base.
- **Technical / Data (`.eyebrow`, `font-mono`):** `IBM Plex Mono` (400, 500) with `tabular-nums` for eyebrows, finish codes (`CPT-1`, `LVT-1`), SF/LF quantities, sheet numbers (`SHEET A-101`), and phone numbers.
- **Hand-drawn map notes only:** `Caveat` (600, 700) reserved strictly for the hand-sketched outside annotations on the Northern California coverage map.

### Shape & Depth
- **Global radius scale (`src/index.css`):** `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 20px`, `--radius-xl: 24px`, `--radius-2xl: 28px`. Keep all cards smoothly rounded (`rounded-lg` / `rounded-[28px]`).
- **Shadows:** Reserve `--shadow-sheet` (`shadow-sheet`) for lifted paper/drafting sheets (Hero search bar, Sheet A-101 takeoff card, Service Area map card, Quote form sheet, active Services card).
- **Icons:** Render custom filled SVGs (`fill="currentColor"`) bare on surfaces—do **not** wrap icons in tinted square boxes.

---

## 3. Data & Internationalization (i18n) Rules

- **Single source of truth for content:** Never hardcode user-facing copy inside JSX components.
  - English data: `src/data/data.json`
  - Spanish data: `src/data/data.es.json`
  - Shared UI chrome strings & provider: `src/context/LanguageContext.tsx` (`useLanguage()`)
- **Strict EN/ES parity:** Whenever you add or edit any copy in `src/data/data.json`, you **must** add the matching translation key to `src/data/data.es.json` (and `UI_LABELS` in `LanguageContext.tsx` if adding a shared UI label).
- **Real assets:**
  - Brand logo: `public/assets/aistudio/planpanther-logo-transparent.png` (keep aspect ratio; never recolor).
  - Spokesperson cutouts: true RGBA transparent PNGs in `public/assets/spokesperson/` (`spokesperson_hero.png`, `spokesperson_steps.png`, `spokesperson_contact.png`). Never use opaque JPEGs with CSS mask hacks.
  - Service card illustrations: `public/assets/services/service_*.jpg` (1:1 colorful studio backdrops).
  - Division 09 material swatches: `public/assets/finishes/finish_*.jpg` (9 tactile flooring swatches).
  - Coverage map: `public/assets/maps/norcal-map.png` (zoom-7 ESRI World Street Map with exact Web Mercator hub coordinates).

---

## 4. Architecture & Motion Patterns

### Pages & Routes (`src/App.tsx`)
1. **`/` (Landing Page):**
   - Sticky borderless frosted-glass `Navbar` (hides on scroll down, glides back on scroll up, includes `EN / ES` language switcher).
   - `Hero`: Clean 55/45 split with `ProjectSearchBar` + full-width 3-column bottom spec strip, followed by Bottleneck + interactive `TakeoffWorkspace` (Sheet A-101).
   - `ServicesSection`: Full-bleed fanned 5-card carousel with animated floating backdrop shapes, 5-second interactive hover mini-showcases (`ServiceHoverShowcase.tsx`), and the 9-swatch Division 09 visual material grid.
   - `ProcessAndFinishes`: Spokesperson Pose 2 + 4 numbered steps.
   - `DeliverablePreview`: Dark ink section with 3 deliverable cards + blue overflow-partner callout band.
   - `CoverageAndPartner`: Real Northern California map with outside hand-drawn ink callouts + fixed-height FAQ accordion (zero layout shift on expand/collapse).
   - `FinalCtaFooter`: Compact dark ink CTA band linking to `/projects` and `/start`, plus shared `SiteFooter`.
2. **`/projects` (`ProjectSearchPage.tsx`):** Live searchable & filterable commercial flooring bid directory (pre-populated from Hero search params).
3. **`/start` (`ProjectIntakePage.tsx`):** Dedicated dark-ink page housing the lifted white `BidRequestModal` Project Intake Sheet.

### Motion Rules
- **Scroll reveals:** Use `<AnimatedContent />` (`src/components/AnimatedContent.tsx`, GSAP + ScrollTrigger) with subtle distances (`40–70px`), `duration={0.75–0.85}`, `once={true}`.
- **Global click feedback:** App root is wrapped in `<ClickSpark />` (`src/components/ClickSpark.tsx`).
- **Accessibility:** Every animation **must** respect `prefers-reduced-motion: reduce`. Maintain keyboard focus rings (`focus-visible:outline-2`), semantic landmarks (`header`, `main`, `nav`, `footer`, one `h1` per view), and `aria-live="polite"` on interactive readouts.

---

## 5. Pre-Ship Checklist

- [ ] No hardcoded copy in components; `data.json` and `data.es.json` keys match 1:1.
- [ ] Zero `lucide-react` or external icon imports; all icons come from `src/components/Icons.tsx`.
- [ ] All interactive elements work in both `EN` and `ES` and across `/`, `/projects`, and `/start`.
- [ ] `npm run lint` (`tsc --noEmit`) passes with 0 errors.
- [ ] `npm run build` succeeds cleanly.

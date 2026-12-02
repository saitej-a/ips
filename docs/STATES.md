# STATES.md — Edge Cases, Responsive Layout & Accessibility

**Project:** Integrated Power Systems (`[https://upsbatterymart.com/](https://upsbatterymart.com/)`)

**Target Devices:** Mobile (`375px`), Tablet (`768px`), Desktop (`1280px+`)

**Themes:** Light Mode & Dark Mode (WCAG 2.1 AA Compliant)

**Primary Contact:** Laxman.V | `+91-9652742757` | `ipowersys@yahoo.com`

---

## 1. Data & UI States Matrix

Because this application is a static React 19 SPA with zero backend dependencies, every view must handle slow mobile networks, missing product images, invalid query strings, extreme text lengths, and user input errors gracefully without broken layouts or dead ends.

### 1.1 Image States (`<AssetImage/>` Component)

All visuals pass through `src/components/shared/AssetImage.tsx`. Every image slot supports four deterministic states:

| State | Trigger Condition | Visual & DOM Behavior |
| --- | --- | --- |
| **1. Loading (Slow 3G/4G)** | `src` is a valid `/ref/*` path and `isLoaded === false` | Renders the aspect-ratio container with a subtle pulse skeleton (`bg-muted-surface animate-pulse`) while `<img>` loads lazily (`opacity-0` -> `opacity-100 transition-opacity duration-300` on `onLoad`). Prevents Cumulative Layout Shift (CLS = `0`). |
| **2. Loaded (Happy Path)** | `src` resolves and `onLoad` fires | Displays the image with `object-cover` and asset-specific `objectPosition` (e.g., `object-center` on cropped hospital assets).

 |
| **3. Missing Asset (Planned Fallback)** | `src` is `undefined` or `null` (standalone products not in `public/ref/`) | Immediately renders the **labeled neutral muted aspect-ratio box** (`bg-muted-surface border border-dashed border-border-strong/50 text-ink-secondary`) displaying `[ 4:3 • 800×600 • <Product Name> ]`. Never fetches external URLs. |
| **4. Runtime Error (`onError`)** | `src` fails to load or file is missing in production | `onError` sets `hasError = true` and seamlessly switches to the exact same **labeled neutral muted aspect-ratio box** so the user never sees a broken browser image icon. |

---

### 1.2 Page & Component State Specifications

#### A. Guided Power Selector (`GuidedPowerSelector.tsx` on `/`)

* **Default Initial State:** Pre-selects `propertyType = "home"`, `powerProblem = "outages"`, and `selectedLoads = []` so the Recommendation Output Card is immediately visible and actionable on first paint without requiring clicks.
* **Active Selection State:** Toggling property type, power problem, or load checkboxes updates the recommendation card instantaneously via `selectorEngine.ts` (wrapped in `framer-motion` `<AnimatePresence mode="wait">` subtle fade).
* **Reset State (`Reset Choices` Button):** Clicking **"Reset Choices"** restores `propertyType = "home"`, `powerProblem = "outages"`, and clears `selectedLoads = []` in one tap.
* **Extreme Selection State:** If a user checks all 5 appliance options simultaneously, the summary pill list wraps cleanly (`flex-wrap gap-1.5`) inside the recommendation card without overflowing horizontally on `375px` screens.

#### B. Product Catalog & Category Filter (`ProductsPage.tsx` on `/products`)

* **Happy Path (`?category=all` or valid slug across 6 categories: `online-ups`, `stabilizers`, `cvt`, `inverters`, `batteries`, `solar`):** Displays the active filter pill highlighted in Space Indigo / Bright Lemon (`bg-accent text-on-accent border-border-strong` or Space Indigo active state) and renders matching product cards in a responsive grid (`1 col` mobile -> `2 cols` tablet -> `3 cols` desktop). Zero prices or rupee figures appear in any state.
* **Invalid / Empty Filter State (`?category=unknown` or 0 matches):**
* Renders a centered **Empty State Card**:
* Icon: `SearchX` (`lucide-react`)
* Heading: `"No products found in this category"`
* Body: `"We couldn't find any products matching that filter. Reset the filter to view all power backup systems or call us directly for help."`
* Primary Action: **`Reset Filter`** button (clears `?category` param back to `all`).
* Secondary Action: **`Call +91-9652742757`** (`tel:+919652742757`).




* **Scaling State (100+ Product Cards):** Cards use consistent fixed-height aspect-ratio image frames (`aspect-[4/3]`) and `flex-col justify-between` card bodies so CTA buttons stay aligned at the bottom of every card regardless of description length.

#### C. Hospital Installations & Lightbox (`TestimonialsPage.tsx` on `/testimonials`)

* **Default Gallery State:** Renders all 5 verified hospital installations (`Gowthami Multi Speciality Hospital`, `Little Star Children Hospital`, `Thirupati Hospital` x2, `Sahasra Care Hospitals`).


* **Lightbox Open State (`activeIndex !== null`):**
* Opens `InstallationLightbox.tsx` (`shadcn/ui` `<Dialog>`).
* Displays full uncropped photo (`max-h-[75vh] w-auto object-contain`), installation title, city, system capacity, installation date (if recorded), `Previous` / `Next` buttons, and item counter (`1 of 5`).
* **Keyboard & Pointer Exit:** Closes on `Escape` key, clicking the backdrop overlay, or clicking the top-right `Close` (`×`) button. Restores focus to the exact gallery card trigger upon closing.


* **Single-Item Boundary:** If the gallery ever has `<= 1` item, `Previous` and `Next` arrow buttons are hidden.

#### D. Contact Form & Map Toggle (`ContactPage.tsx` on `/contact`)

* **Idle Form State:** Empty inputs (`Your Name`, `Phone Number`, `City / Area`) and default dropdown values (`Property Type: Home`, `Requirement: Online UPS`).
* **Validation Error State (`react-hook-form` + `zod`):**
* Triggers on submit (and `onBlur` after first touch).
* Invalid `name` (< 2 chars): `"Please enter your name (at least 2 characters)."`
* Invalid `phone` (not a valid 10-digit Indian mobile number after stripping spaces/`+91`): `"Please enter a valid 10-digit mobile number."`
* Error text renders directly below the input with `role="alert"` and `aria-invalid="true"` + red border (`border-red-600 dark:border-red-400`).


* **Submitted Success State (Pure Frontend — Option A):**
* Replaces the form with a high-contrast confirmation card:
* Heading: `"Thank you, [Submitted Name]! Your request is ready."`
* Summary of selected property type, requirement, and city.
* Primary Button: **`Call +91-9652742757 Now`** (`tel:+919652742757`).
* Secondary Button: **`Send Details on WhatsApp`** (pre-filled with their exact form inputs).
* Tertiary Link: **`Submit Another Request`** (resets form back to Idle State).




* **Lightweight Static Location Card & Interactive Map Toggle:**
* **Default State (Fast Load, Zero External Requests):** Renders a clean static location card displaying the Mancherial showroom address (`H.No: 6-76, Opp: Kotak Mahindra Bank, Market Rd, Iqbal Ahmed Nagar, Mancherial, Telangana 504208`), landmark badge, **"Load Interactive Map"** button, and **"Open in Google Maps"** external link (`target="_blank" rel="noopener noreferrer"`).
* **Expanded Map State:** Clicking **"Load Interactive Map"** mounts the Google Maps `<iframe>` (`loading="lazy"`, `src="https://maps.google.com/maps?q=18.8777119,79.4464592&z=16&output=embed"`) with a pulse loading placeholder underneath until the map frame finishes painting, plus a **"Hide Map"** toggle.



#### E. 404 Not Found State (`NotFoundPage.tsx` on `*`)

* Displays `"Page Not Found"`, a brief explanation, **`Back to Home`** (`/`), **`Browse Products`** (`/products`), and **`Call +91-9652742757`**.

---

### 1.3 Extreme Text & Content Overflow Rules

* **Long Client / Hospital Names** (e.g., *"Gowthami Multi Speciality Hospital — Armoor"*, *"20 kVA 3-Phase Input / 1-Phase Output Online UPS System"*):


* Never truncate with `truncate` on headings; allow natural multi-line wrapping (`line-clamp-3` max on card subtitles) so critical kVA/phase details remain readable.


* **Long Addresses & Contact Strings** (e.g., `H.No: 6-76, Opp: Kotak Mahindra Bank, Market Rd, Iqbal Ahmed Nagar, Mancherial, Telangana 504208`):
* Apply `break-words` on address containers and `whitespace-nowrap` on phone numbers (`+91-9652742757`) so numbers never split awkwardly across two lines.


* **Brand Logo Protection in Dark Mode:**
* `public/ref/logo.jpg` is always enclosed inside a white badge (`bg-white px-2.5 py-1.5 rounded-lg border border-border-subtle`) so the mark never clashes against `#1C1E2E` / `#2B2D42` dark surfaces.





---

## 2. Responsive Breakpoints & Layout Shifts

All layouts are built mobile-first using Tailwind CSS v4 breakpoints (`375px` base, `md: 768px` tablet, `xl: 1280px` desktop).

| UI Element | Mobile (`375px` – `767px`) | Tablet (`768px` – `1279px`) | Desktop (`1280px+`) |
| --- | --- | --- | --- |
| **Top Announcement Bar** | Compact 1-line text (`text-xs py-1.5 px-3`), phone number tappable (`tel:`). | Full text centered (`text-sm py-2`). | Full text centered (`max-w-7xl mx-auto`). |
| **Header & Navigation (`Navbar.tsx`)** | Logo badge left; **Theme Toggle** + **Hamburger Menu (`Menu` icon)** right. Primary `Call` button moves to sticky bottom bar to save header space. Mobile drawer opens full-width vertical nav links + `Call` CTA. | Logo left; compact horizontal nav links (`text-sm gap-4`), **Theme Toggle**, and `Call` icon-button right. | Full horizontal nav (`gap-7`), **Theme Toggle**, and full `Call +91-9652742757` pill button right. |
| **Mobile Sticky Bottom Bar (`MobileActionBar.tsx`)** | **Visible (`fixed bottom-0 inset-x-0 h-14 z-40`):** 2 equal-width buttons (`Call Now` + `WhatsApp`). `<main>` adds `pb-16` so footer content is never covered. | **Hidden (`md:hidden`)** — header and inline CTAs handle conversion cleanly. | **Hidden (`md:hidden`)**. |
| **Hero Section (`HeroSection.tsx`)** | Single-column stack (`py-10 px-4`): Eyebrow -> H1 (`text-3xl`) -> Subhead -> Full-width stacked CTAs -> Visual card below. | 2-column split (`grid-cols-12`, 7 cols copy / 5 cols visual) with `text-4xl` H1. | Spacious 2-column split (`max-w-7xl`, `py-20`, `text-5xl` H1) + 4-column Trust Strip below. |
| **Guided Power Selector (`GuidedPowerSelector.tsx`)** | Single-column vertical stack: Step 1 (2x2 grid) -> Step 2 (1-col radio stack) -> Step 3 (1-col checkboxes) -> Recommendation Output Card below. | 2-column layout (`grid-cols-12`): Left 7 cols for Steps 1–3; Right 5 cols for live Recommendation Output Card. | 2-column layout (`grid-cols-12`): Left 7 cols for Steps 1–3; Right 5 cols sticky Recommendation Card (`sticky top-24`). |
| **Products Filter Tabs (`/products`)** | **Single horizontally scrollable pill row** (`flex flex-nowrap overflow-x-auto gap-2 pb-2 -mx-4 px-4`) with `shrink-0` pills so all 7 tabs (`All` + 6 categories) stay accessible without pushing products below the fold. | Centered wrapped pill row (`flex-wrap justify-center gap-2.5`). | Centered wrapped pill row (`gap-3`). |
| **Product & Installation Grids** | `grid-cols-1 gap-5` (full-width cards with `44px+` touch targets). | `grid-cols-2 gap-6`. | `grid-cols-3 gap-8` (`max-w-7xl mx-auto`). |
| **Services List (`/services`)** | Stacked cards (`grid-cols-1 gap-6`). | 2-column grid (`grid-cols-2 gap-6`). | Alternating 2-column feature rows (`max-w-6xl mx-auto`) with visual highlights. |
| **Contact Page (`/contact`)** | Single-column stack: Direct Call/WhatsApp cards -> Callback Form -> Static Location Card + Map Toggle. | 2-column split (`grid-cols-2 gap-8`): Direct Contact & Location Card left; Callback Form right. | 12-column split (`5 cols` Direct Contact & Location Card / `7 cols` Callback Form). |
| **Global Footer (`Footer.tsx`)** | Single-column stacked sections (`gap-8`, `pb-20` to clear sticky mobile bar). | 2-column grid (`grid-cols-2 gap-8`). | 4-column grid (`grid-cols-4 gap-10`, `max-w-7xl mx-auto`). |

---

## 3. Accessibility Baseline (WCAG 2.1 AA)

### 3.1 Color Contrast Minimums (`≥ 4.5:1` Normal Text, `≥ 3.0:1` Large Text & UI Borders)

Every foreground/background pair in both Light and Dark themes must meet WCAG 2.1 AA contrast (`DESIGN.md` Space Indigo + Bright Lemon palette):

* **Light Mode Pairs:**
* Primary Body Text: `--text-primary` (`#000000`) on `--bg-canvas` (`#FFFFFF`) — Contrast **`21.0:1`**
* Secondary Body Text: `--text-secondary` (`#2B2D42`, Space Indigo) on `--bg-surface` (`#FFFFFF`) — Contrast **`13.6:1`**
* Primary CTA Button (Bright Lemon): `--accent-primary` (`#F8F32B`) paired with **pure black text `--text-on-accent` (`#000000`, `font-semibold`)** and `1.5px solid #000000` border — Contrast **`18.3:1`** *(never place white text on Bright Lemon)*.
* Secondary CTA Button (Space Indigo): `--accent-secondary` (`#2B2D42`) paired with **white text `--text-on-secondary` (`#FFFFFF`)** — Contrast **`13.6:1`**.


* **Dark Mode Pairs:**
* Primary Body Text: `--text-primary` (`#FFFFFF`) on `--bg-canvas` (`#1C1E2E`) — Contrast **`16.4:1`**
* Secondary Card Text: `--text-secondary` (`#C7CEDB`) on `--bg-surface` (`#2B2D42`) — Contrast **`8.8:1`**
* Primary CTA Button (Bright Lemon): `--accent-primary` (`#F8F32B`) paired with `--text-on-accent` (`#000000`, `font-semibold`) — Contrast **`18.3:1`**.
* Outline / Link Accents: `--accent-primary` (`#F8F32B`) on `#1C1E2E` / `#2B2D42` — Contrast **`12.5:1+`**.



### 3.2 Semantic Landmarks & Heading Hierarchy

* **Skip Link:** First focusable element in `Layout.tsx` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>`.
* **Landmarks:**
* `<header>` wraps `AnnouncementBar` and `Navbar`.
* `<nav aria-label="Primary Navigation">` wraps top-level route links; `<nav aria-label="Product Categories">` wraps `/products` filter pills.
* `<main id="main-content">` wraps route `<Outlet/>` (sole `<main>` per page).
* `<footer>` wraps `Footer.tsx`.


* **Heading Discipline:** Exactly one `<h1>` per page (`32px–48px`), followed by sequential `<h2>` section headings and `<h3>` card titles—never skipping heading levels.

### 3.3 Keyboard Navigation, Focus Rings & Modal Traps

* **Visible Focus Rings:** Global focus-visible utility applied to all buttons, links, inputs, radio cards, and checkboxes:
`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E]`
* **Touch Target Minimums:** All interactive buttons, filter pills, theme toggles, and mobile bottom bar actions enforce `min-h-[44px] min-w-[44px]`.
* **Modal Focus Traps (`InstallationLightbox.tsx` & Mobile Nav Drawer):**
* Built on Radix UI `<Dialog>`, which automatically traps `Tab` / `Shift+Tab` inside the modal, sets `aria-modal="true"`, locks background scroll, closes on `Escape`, and returns focus to the triggering element on close.
* Lightbox registers `ArrowLeft` and `ArrowRight` key handlers to cycle installation photos cleanly.


* **Screen Reader Labels:**
* Icon-only buttons (`ThemeToggle`, Mobile Hamburger `Menu`, Lightbox `Close`, `Previous`, `Next`) include explicit `aria-label` attributes (`"Switch to dark mode"`, `"Open navigation menu"`, `"Close image preview"`).
* Decorative icons (`lucide-react` icons inside labeled buttons) carry `aria-hidden="true"`.



### 3.4 Reduced Motion Support (`prefers-reduced-motion`)

* Wrap the application root in `App.tsx` with Framer Motion's `<MotionConfig reducedMotion="user">` so all `framer-motion` slide/scale transitions automatically downgrade to instant or opacity-only fades when the user's operating system has **Reduce Motion** enabled.
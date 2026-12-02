# DESIGN.md — Integrated Power Systems (`upsbatterymart.com`)

**Visual & Interaction Contract (Anti-Slop Core)**

* **Brand:** Integrated Power Systems (`[https://upsbatterymart.com/](https://upsbatterymart.com/)`)
* **Business Model:** Static Hardware Catalog & Direct-to-Owner Lead Conversion (Call `+91-9652742757`, WhatsApp, Facebook — zero pricing, zero cart/payment checkout)
* **Primary Audience:** Residential homeowners, retail shopkeepers, and hospital/diagnostic administrators across Telangana needing plain-English power backup sizing and direct human support
* **Theme Support:** Dual-Mode (High-Legibility Light Mode + Space Indigo Dark Mode)

---

## 1. Visual Direction & References

### Reference Benchmarks (What to Borrow vs. What to Reject)

1. **EcoFlow / Jackery Consumer Hardware Storefronts**
   * **Borrow:** Approachable, non-intimidating framing of power backup translated into plain household/clinic outcomes (*"Keeps lights, fans, Wi-Fi, billing computers & ICU equipment running safely"*), paired with clean hardware framing and an immediate 3-step selector-to-call conversion flow.
   * **Reject:** Heavy dark-mode lifestyle hero videos, e-commerce checkout carts, promo countdown banners, and overly futuristic neon accents.

2. **Apple Hardware Compare & Tech Specs Sheets**
   * **Borrow:** Crisp hairline grid dividers (`1px`), generous breathing room around hardware photography, scannable tabular numerals for technical readouts (`kVA`, `Ah`, phone numbers), and unmistakable primary action buttons.
   * **Reject:** Excessive scroll-jacking animations and ultra-thin light-gray body text that reduces contrast for older buyers.

### Source Content & Asset Integration (`upsbatterymart.com`)

* **Catalog Taxonomy (6 Categories):** Organize products strictly around Integrated Power Systems' verified lineup:
  1. *Online UPS Systems* (`Elnova`, `Vertiv`, `Fuji (Consul)`, `Microtek`)
  2. *Servo Voltage Stabilizers* (Single-Phase & Three-Phase Air-Cooled / Oil-Cooled)
  3. *CVT (Constant Voltage Transformers)*
  4. *Home & Shop Inverters* (`Exide`, `Microtek`)
  5. *Batteries — Tubular, SMF/VRLA & Lithium Batteries* (`Amaron`, `Exide`, `Amaron Quanta`, Lithium Packs)
  6. *Rooftop Solar Power Systems* (On-Grid, Off-Grid & Hybrid)

* **Product Photography & Fallback Treatment:**
  * All images render through `<AssetImage/>` (`src/components/shared/AssetImage.tsx`) using `object-cover` inside consistent aspect-ratio containers (`4:3`, `1:1`, `3:4`, `4:5`, `16:9`).
  * Where standalone product shots are not yet present in `public/ref/`, render a labeled neutral muted-surface dashed aspect-ratio box (`[ 4:3 • 800×600 • <Product Name> ]`) using `--bg-muted` and `--border-strong` tokens—never invent external URLs or generic stock photography.
  * Because `public/ref/logo.jpg` has a solid white background, always enclose it in a crisp white pill wrapper (`bg-white px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)]`) so it stays sharp in dark mode.

---

## 2. Exact Design Tokens

### Core Brand Palette (Source Anchors)

* **Space Indigo:** `#2B2D42`
* **Lavender Grey:** `#8D99AE`
* **Bright Lemon:** `#F8F32B`
* **Pure White:** `#FFFFFF`
* **Pure Black:** `#000000`

### Color Tokens — Light & Dark Modes

> **Contrast Rule:** Bright Lemon (`#F8F32B`) has a relative luminance of `0.89`. Never place `#FFFFFF` or `#8D99AE` text on `#F8F32B`. Always pair `#F8F32B` backgrounds with `#000000` or `#2B2D42` text (WCAG AAA > 12:1 contrast) and frame yellow buttons with a `1.5px` solid `#000000` or `#2B2D42` border in Light Mode so edges remain crisp against white surfaces.

| Token Role | CSS Variable | Light Mode | Dark Mode | Usage Notes |
| --- | --- | --- | --- | --- |
| **Background (Canvas)** | `--bg-canvas` | `#FFFFFF` | `#1C1E2E` | Page-level background (deepened Space Indigo in dark mode) |
| **Surface (Card / Drawer)** | `--bg-surface` | `#FFFFFF` | `#2B2D42` | Product cards, calculator panel, sticky header (exact Space Indigo in dark) |
| **Muted Surface (Recessed)** | `--bg-muted` | `#F4F5F8` | `#232537` | Product image pedestals, spec badge pills, alternating table rows |
| **Primary Text** | `--text-primary` | `#000000` | `#FFFFFF` | Headings, product titles, primary numerical readouts |
| **Secondary Text** | `--text-secondary` | `#2B2D42` | `#C7CEDB` | Body copy, appliance descriptions, warranty terms |
| **Muted / Meta Text** | `--text-muted` | `#5C667A` | `#8D99AE` | Captions, SKU codes, model years, helper labels |
| **Border (Hairline)** | `--border-subtle` | `#D8DDE6` | `#3E425E` | Card outlines, section dividers, input borders |
| **Border (Strong / Active)** | `--border-strong` | `#2B2D42` | `#8D99AE` | Selected calculator appliances, active filter tabs, button edges |
| **Primary Accent** | `--accent-primary` | `#F8F32B` | `#F8F32B` | Primary CTAs ("Enquire on WhatsApp", "Calculate Backup"), active highlights |
| **On-Accent Text** | `--text-on-accent` | `#000000` | `#000000` | Text & icons inside `#F8F32B` buttons and badges |
| **Secondary Accent** | `--accent-secondary` | `#2B2D42` | `#FFFFFF` | Secondary solid buttons ("Call Owner", "Request Industrial Quote") |
| **On-Secondary Text** | `--text-on-secondary` | `#FFFFFF` | `#000000` | Text inside secondary solid buttons |
| **Success (In Stock / Live)** | `--status-success` | `#15803D` | `#4ADE80` | "Ready for Same-Day Installation", "Authorized Dealer" |
| **Warning (High Load / Caution)** | `--status-warning` | `#B45309` | `#FBBF24` | Heavy-load / motor starting-surge notices and caution callouts |
| **Error (Validation)** | `--status-error` | `#B91C1C` | `#F87171` | Invalid wattage input or missing phone number in callback form |

---

### Typography Tokens (Anti-Slop D2C Hardware Stack)

* **Display & Headings:** `'Space Grotesk', sans-serif` — geometric precision with industrial character; replaces generic `Inter`/`Poppins`.
* **Body & UI Controls:** `'DM Sans', sans-serif` — open apertures, high legibility for non-technical residential buyers.
* **Technical Specs & Numerals:** `'JetBrains Mono', monospace` with `font-variant-numeric: tabular-nums` — used for `kVA`, `VA`, `Ah`, `W`, backup runtime (`hrs`), warranty years, and phone numbers.

| Style Role | Font Family | Weight | Desktop Size | Mobile Size | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- | --- |
| **Hero Headline (`H1`)** | `Space Grotesk` | `700` | `3.25rem` (`52px`) | `2.125rem` (`34px`) | `1.10` | `-0.03em` |
| **Section Title (`H2`)** | `Space Grotesk` | `700` | `2.25rem` (`36px`) | `1.625rem` (`26px`) | `1.15` | `-0.025em` |
| **Card / Module Title (`H3`)** | `Space Grotesk` | `600` | `1.25rem` (`20px`) | `1.125rem` (`18px`) | `1.25` | `-0.015em` |
| **Body Lead** | `DM Sans` | `400` | `1.125rem` (`18px`) | `1.00rem` (`16px`) | `1.55` | `0em` |
| **Body Standard** | `DM Sans` | `400` | `0.9375rem` (`15px`) | `0.9375rem` (`15px`) | `1.50` | `0em` |
| **UI Button / Nav Label** | `DM Sans` | `600` | `0.875rem` (`14px`) | `0.875rem` (`14px`) | `1.00` | `0.01em` |
| **Spec Badge / Technical Readout** | `JetBrains Mono` | `600` | `0.8125rem` (`13px`) | `0.75rem` (`12px`) | `1.20` | `0.02em` |
| **Eyebrow / Category Tag** | `JetBrains Mono` | `500` | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `1.20` | `0.08em` (Uppercase) |

---

### Layout, Grid & Spacing Tokens

* **Max Container Width:** `1280px` (`80rem`), centered with horizontal viewport padding of `24px` (`1.5rem`) on desktop and `16px` (`1rem`) on mobile.
* **Grid System:**
  * Desktop (`>= 1280px` / `>= 1024px`): `12-column` CSS Grid with `24px` (`1.5rem`) column gap.
  * Product & Installation Grid: `3 columns` on desktop (`grid-cols-3`), `2 columns` on tablet (`grid-cols-2`), `1 column` on mobile (`grid-cols-1`).
  * Guided Power Selector Split: `7 columns` (Steps 1–3 controls) + `5 columns` (sticky live recommendation card) on tablet/desktop.


* **Section Vertical Rhythm:**
* Standard Section Padding: `80px` (`5rem`) top & bottom on desktop; `48px` (`3rem`) on mobile.
* Tight / Utility Strip (Brand Authorization Bar): `32px` (`2rem`) top & bottom, separated by `1px solid var(--border-subtle)`.


* **Card Padding:** `20px` (`1.25rem`) uniform interior padding on product cards; `28px` (`1.75rem`) on interactive calculator and quote panels.
* **Border Radius Scale (Tactile Hardware Corners — Not Pill-Slop):**
* Cards & Panels: `8px` (`0.5rem`)
* Buttons & Inputs: `6px` (`0.375rem`)
* Spec Badges & Category Pills: `4px` (`0.25rem`)
* Product Image Pedestal: `6px` (`0.375rem`)


* **Borders & Elevation Rules:**
* Default resting elevation uses crisp `1px solid var(--border-subtle)` borders instead of blurry drop shadows.
* Hover elevation on interactive cards uses a hard hardware-style offset shadow: `4px 4px 0px var(--border-strong)` paired with `border-color: var(--border-strong)`.



---

## 3. Core Component & Conversion Contracts

### A. Top Announcement Bar & Sticky Navigation (`<AnnouncementBar/>` + `<Navbar/>`)

* **Top Announcement Bar:** Slim `#2B2D42` Space Indigo bar displaying `10+ Years of Trusted Power Backup & Voltage Protection Across Telangana | Free Site Load Check: +91-9652742757` (tappable `tel:` link in `JetBrains Mono`).
* **Sticky Header (`68px` height):**
  * **Left:** Brand logo (`public/ref/logo.jpg`) inside a crisp white pill wrapper (`bg-white px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)]`) so it stays legible in both Light and Dark modes.
  * **Center Links (6 routes):** `Home`, `About`, `Products`, `Services`, `Testimonials`, `Contact` (with active indicator; collapses into a Radix `<Dialog>` mobile drawer below `md`).
  * **Right Utility Cluster:**
    1. Light / Dark Mode toggle (`ThemeToggle.tsx`, `min-h-[44px] min-w-[44px]` touch target, `1px` border).
    2. Primary CTA: `Call +91-9652742757` (`#F8F32B` fill, `#000000` text, `1.5px solid #000000` border in Light Mode, `JetBrains Mono` phone readout).

### B. Animated Split Hero (`<HeroSection/>` on `/`)

* **Layout:** `12-column` split (`7 cols` copy / `5 cols` showcase on tablet/desktop; stacked on mobile) over solid `--bg-canvas` (no background gradients).
* **Left Column (Staggered GPU Entrance + Direct Conversion):**
  * Eyebrow (`JetBrains Mono`): `10+ YEARS OF RELIABLE POWER SOLUTIONS`
  * `H1`: `Uninterrupted Power for Your Home, Shop, and Hospital.`
  * Lead copy: Plain-English reassurance covering sudden power cuts, voltage fluctuations, and critical hospital/office backup across Telangana.
  * **Action Row (Above the fold):**
    * Primary CTA: `Call Now: +91-9652742757` (`#F8F32B` fill, `#000000` text, `1.5px` dark border)
    * Secondary CTA: `Help Me Choose a Product` (`--accent-secondary`, smooth-scrolls to `#product-selector`)
    * Subtle text link: `Ask on WhatsApp` (`wa.me/919652742757`)
* **Right Column (Animated Power-Protection Showcase Frame):**
  * Crisp `1px` bordered Space Indigo (`#2B2D42`) hardware frame showcasing the cropped `public/ref/ref.jpg` (or `public/ref/thirupati hospital 2.jpg`) visual paired with an **animated Pure Sine Wave / 0 ms Transfer-Time SVG waveform & status strip** anchored cleanly below the frame (never tilted or floating over the photo): `Pure Sine Wave` • `0 ms Online Transfer` • `Trusted by Leading Hospitals`.
  * Animated via `framer-motion` GPU-composited properties (`opacity`, `y`, `scale`, SVG `pathLength`) and automatically simplified under `<MotionConfig reducedMotion="user">`.

### C. Spec-Badged Product Card (`ProductsPage.tsx` — Zero Pricing)

Every product card strictly avoids pricing (`price`, `mrp`, `cost`), `"Best Price"` language, and e-commerce cart jargon, using this vertical anatomy:

1. **Top Row:** Category / Brand Tag (`ELNOVA`, `VERTIV`, `FUJI (CONSUL)`, `MICROTEK`, `EXIDE`, `AMARON`, `QUANTA`, `CVT`, `LITHIUM`, `SOLAR`) in `JetBrains Mono` + Availability indicator (`Free Site Sizing` in `--status-success`).
2. **Media Frame:** `4:3` `<AssetImage/>` container (`--bg-muted`) displaying a verified photo (`object-cover`) or the labeled neutral dashed fallback box (`[ 4:3 • 800×600 • <Product Name> ]`).
3. **Title & Plain-English `"Best For"` Summary:** `H3` product/brand name + plain-English use case (e.g., *"Best for Hospitals, Diagnostic Labs & Server Rooms"*).
4. **Key Technical Highlights (`1px` hairline border grid in `JetBrains Mono`):** Configuration, topology, or protection details (e.g., `3-Phase In / 1-Phase Out`, `Double-Conversion Online`, `Isolation Transformer Compatible`, `Old Battery Exchange Available`)—without invented runtime numbers or prices.
5. **Dual Direct-Action Footer (`mt-auto` aligned):**
   * **Primary Button:** `Call +91-9652742757 for Sizing` (`#F8F32B` fill, `#000000` text, `1.5px` border) — triggers `tel:+919652742757`.
   * **Secondary Button:** `Ask on WhatsApp` (`1px solid var(--border-strong)` outline) — opens pre-filled `wa.me/919652742757?text=...` with that exact product/brand name.

### D. 3-Step Guided Power Selector (`<GuidedPowerSelector/>` at `#product-selector`)

Designed so non-technical homeowners, shopkeepers, and hospital managers can identify the right product category in 30 seconds without electrical wattage math:

* **Left Panel (7 Columns — 3 Input Steps):**
  * **Step 1 — Property Type (Radio Cards):** `Home / Apartment`, `Retail Shop / Office`, `Hospital / Diagnostic Lab`, `Factory / Commercial Building`.
  * **Step 2 — Power Problem (Radio Cards):** `Frequent Power Cuts`, `Low or Fluctuating Voltage`, `Zero-Second Backup for Sensitive Machines`, `Old Battery Not Holding Charge`, `Lower Monthly Electricity Bills`.
  * **Step 3 — Appliances / Load Checklist (Multi-Select Checkboxes):** `Lights & Ceiling Fans`, `Wi-Fi Router, TV & Fridge`, `Billing Computer, Printer & CCTV`, `Air Conditioners / Heavy Motors`, `ICU / Lab / Medical Machines`.
  * Includes a one-tap **`Reset Choices`** action.
* **Right Panel (5 Columns — Sticky Recommendation Output Card on `#2B2D42` Space Indigo surface with `#FFFFFF` text in both modes for unmistakable instrument contrast):**
  * Dynamically displays the matched product category & recommended brands via `selectorEngine.ts` (with subtle `framer-motion` `<AnimatePresence mode="wait">` fade).
  * Summarizes selected property, problem, and load checklist pills (`flex-wrap gap-1.5` so 375px viewports never overflow).
  * Reassurance note prompting a direct call to `Laxman.V` for exact kVA/Ah load verification.
  * **Primary CTA:** `Call +91-9652742757 to Confirm Capacity` (`#F8F32B` fill, `#000000` text).
  * **Secondary CTA:** `Send Selection on WhatsApp` (pre-filled `wa.me` link encoding property, problem, checked appliances, and recommendation).

### E. Authorized Brand Matrix, Services & Social Channels

* **Authorized Brand Matrix (`/about` & Home):** Text/badge grid of verified brands carried (`Elnova`, `Vertiv`, `Fuji (Consul)`, `Microtek`, `Exide`, `Amaron`, `Amaron Quanta`) inside crisp `1px` bordered cells—no missing third-party brand logo files assumed.
* **Services & Contact Channels:** Covers `Free Site Load Calculation`, `On-Site Installation`, `Annual Maintenance Contracts (AMC)`, `Old Battery Buyback & Exchange`, and `Emergency Breakdown Support`, with direct `Call`, `WhatsApp`, and **Facebook** (`facebook.com/IntegratedPowerSystems.IPS`) links.

### F. Mobile Sticky Bottom Action Bar (`<MobileActionBar/>`, `< 768px` only)

* Fixed `56px` (`h-14`) bottom bar (`md:hidden`, `z-40`) with two equal-width tap targets (`min-height: 44px`), cleared by `pb-16 md:pb-0` on `<main>`:
  * Left: `Call Now` (`--accent-secondary` / Space Indigo)
  * Right: `WhatsApp` (`#F8F32B` fill with `#000000` text)

---

## 4. Interaction & Motion Rules

Motion should feel like a **calibrated mechanical switch**—crisp, immediate, and GPU-composited (`opacity`, `y`, `scale`, SVG `pathLength`) using `framer-motion` (`^12.4.0`) wrapped in `<MotionConfig reducedMotion="user">`:

* **Easing Curves & Scroll Reveals:**
  * Standard UI Transition: `cubic-bezier(0.2, 0, 0, 1)` (fast response, zero overshoot)
  * Lightbox / Drawer Reveal: `cubic-bezier(0.16, 1, 0.3, 1)`
  * Scroll Reveals: Always set `viewport={{ once: true, amount: 0.2 }}` so elements never re-hide on mobile scroll.
* **Exact Durations:**
  * Button Hover / Active Press: `140ms` (`80ms` press release)
  * Product Card Hover Shift: `180ms`
  * Category Filter / Selector Update: `200ms`
  * Light/Dark Theme Switch: `200ms` (`background-color`, `border-color`, `color` only)
* **State Specifications:**
  * **Hover (Primary `#F8F32B` CTA):** Darkens slightly to `#EAE415`, shifts `-1px` on Y-axis, displays `3px 3px 0px #000000` (Light) or `3px 3px 0px #FFFFFF` (Dark).
  * **Active / Press:** Translates back to `(0, 0)` and collapses offset shadow to `0px` (`80ms`) for tactile feedback.
  * **Focus Visible:** `2px solid #F8F32B` outline/ring with `2px` offset on dark surfaces; `2px solid #2B2D42` with `2px` offset on light surfaces.
  * **Reduced Motion:** `<MotionConfig reducedMotion="user">` and `@media (prefers-reduced-motion: reduce)` disable translate/waveform offsets and downgrade transitions to instant or subtle opacity-only fades.

---

## 5. Explicit "Do Not Use" List (Anti-Slop Guardrails)

Any implementation violating these rules is non-compliant with this contract:

1. **NO Pricing or E-Commerce Cart Flows:** Do NOT display prices, MRP, rupee estimates, EMI calculators, `"WhatsApp for Best Price"`, `"Add to Cart"` buttons, shopping bag drawers, quantity steppers, or payment gateways.
2. **NO Banned AI Fonts:** Do NOT load `Inter`, `Roboto`, `Poppins`, or `Open Sans`. Use only `Space Grotesk`, `DM Sans`, and `JetBrains Mono`.
3. **NO SaaS Gradients or Glows:** Do NOT use purple/blue mesh gradients, linear hero background gradients, glowing neon yellow drop-shadows, or radial background blurs.
4. **NO Glassmorphism:** Do NOT use `backdrop-filter: blur()` cards or semi-transparent frosted overlays. Use solid `#FFFFFF`, `#F4F5F8`, `#1C1E2E`, and `#2B2D42` surfaces.
5. **NO White Text on Bright Lemon (`#F8F32B`):** Every `#F8F32B` surface must use `#000000` or `#2B2D42` foreground text/icons.
6. **NO Generic Filler Icon Cards:** Do NOT render vague copy (`"24/7 Support"`, `"Best Quality"`, `"Fast Delivery"`). Use verified IPS service pillars, hospital proof, and hardware specs.
7. **NO Floating Tilted Stat Badges or SVG Blobs:** Do NOT float tilted `"+5000 Happy Customers"` pills over product photos, and do NOT use organic SVG blobs behind visuals. Keep hero status callouts anchored inside the hardware frame.
8. **NO Emoji Bullets:** Do NOT use ⚡, 🔋, ✅, or 📞 emojis inside headings, buttons, or spec lists—use crisp `1.5px` stroke monochrome `lucide-react` icons.
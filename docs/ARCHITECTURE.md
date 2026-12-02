# ARCHITECTURE.md — Stack & Code Conventions

**Project:** Integrated Power Systems (`[https://upsbatterymart.com/](https://upsbatterymart.com/)`)

**Target Runtime:** Client-Side Multi-Page SPA deployed on **Vercel**

**Primary Contact:** Laxman.V | `+91-9652742757` | `ipowersys@yahoo.com`

---

## 1. Exact Stack & Approved Dependencies

### Core Toolchain

* **Build Tool:** Vite `^6.2.0` (`@vitejs/plugin-react`)
* **Framework:** React `^19.0.0` + React DOM `^19.0.0`
* **Language:** TypeScript `^5.7.0` (`strict: true`, `.tsx` / `.ts` only)
* **Routing:** `react-router-dom` `^7.3.0` (browser history routing with Vercel SPA rewrites)
* **Styling Engine:** Tailwind CSS `^4.0.0` (`@tailwindcss/vite`)
* **UI Primitives:** `shadcn/ui` (Radix UI primitives + `class-variance-authority` + `clsx` + `tailwind-merge`)
* **Icon Library:** `lucide-react` `^0.475.0` (sole icon set across the entire app)
* **Animation Library:** `framer-motion` `^12.4.0`
* **Forms & Validation:** `react-hook-form` `^7.54.0` + `@hookform/resolvers` `^4.1.0` + `zod` `^3.24.0`

### Locked `package.json` Manifest

```json
{
  "name": "integrated-power-systems",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "^4.1.0",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-slot": "^1.1.2",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.0.0",
    "framer-motion": "^12.4.0",
    "lucide-react": "^0.475.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.54.0",
    "react-router-dom": "^7.3.0",
    "tailwind-merge": "^3.0.0",
    "zod": "^3.24.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.7.0",
    "vite": "^6.2.0"
  }
}

```

> **Strict Dependency Rule:** Do not install additional npm packages (such as `axios`, `swiper`, `react-icons`, `moment`, or state libraries) without explicit user approval.

---

## 2. Asset Relocation & Directory Structure

### `ref/` Folder Migration (Vite Best Practice)

* **Copy** the existing `ref/` directory from the project root into **`public/ref/`** before building (keeping the original `ref/` files untouched and never renaming or deleting them).
* Cropped/cleaned versions of phone-screenshot assets (`gowthami multi speciality hospital.jpg`, `little start children hospital.jpg`, `services and products.jpg`) and `ref.jpg` (without embedded secondary phone bars) may be supplied in `ref/` / `public/ref/` while keeping exact filenames.
* **Why `public/ref/`:**
1. Static paths (`/ref/logo.jpg`, `/ref/ref.jpg`) resolve identically in React components, `index.html` Open Graph meta tags, and `JSON-LD` structured data without Vite content-hash mismatches.
2. Preserves exact filenames (including spaces and original spelling such as `little start children hospital.jpg`) while centralizing all paths inside `src/data/assets.ts` so components never hardcode raw strings.



### Project Directory Tree

```text
integrated-power-systems/
├── public/
│   ├── favicon.svg                               # Space Indigo + Bright Lemon IPS monogram
│   └── ref/                                      # Copied from root ref/
│       ├── gowthami multi speciality hospital.jpg
│       ├── little start children hospital.jpg
│       ├── logo.jpg
│       ├── ref.jpg
│       ├── sahasra care hospitals ccc corner.jpg
│       ├── services and products.jpg
│       ├── thirupati hospital 2.jpg
│       ├── thirupati hospital.jpg
│       └── visiting card.jpg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AnnouncementBar.tsx               # Top 10+ years & phone strip
│   │   │   ├── Footer.tsx                        # 4-col footer + Mancherial/Hyderabad details
│   │   │   ├── Layout.tsx                        # Root shell: Header, Outlet, Footer, MobileBar
│   │   │   ├── MobileActionBar.tsx               # Non-intrusive fixed bottom Call + WhatsApp bar
│   │   │   └── Navbar.tsx                        # Sticky header, Radix Dialog drawer, ThemeToggle, Call CTA
│   │   ├── sections/
│   │   │   ├── GuidedPowerSelector.tsx           # 3-step selector (Property -> Problem -> Loads)
│   │   │   ├── HeroSection.tsx                   # Animated split hero + sine-wave showcase + trust strip
│   │   │   ├── HospitalProofSection.tsx          # Featured hospital proof cards
│   │   │   ├── InstallationLightbox.tsx          # Full-screen zoom modal (shadcn Dialog + Motion)
│   │   │   └── ProductCategoryGrid.tsx           # 6-category overview cards (Online UPS, Stabilizers, CVT, Inverters, Batteries, Solar)
│   │   ├── shared/
│   │   │   ├── AssetImage.tsx                    # Renders verified /ref/ photo OR muted aspect box
│   │   │   ├── CallToActionBanner.tsx            # Reusable direct-call + WhatsApp banner
│   │   │   └── ThemeToggle.tsx                   # Light/Dark mode switcher button
│   │   └── ui/                                   # shadcn/ui primitives (Tailwind v4 styled)
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx                        # Shared by InstallationLightbox & mobile nav drawer
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       └── select.tsx
│   ├── data/
│   │   ├── assets.ts                             # Typed manifest mapping every /ref/ file
│   │   ├── company.ts                            # Phone, WhatsApp, addresses, Maps/FB URLs
│   │   ├── installations.ts                      # 5 verified hospital installation cards & 3 quotes
│   │   ├── products.ts                           # 6 categories (incl. CVT & Lithium Batteries), brands, specs (zero prices)
│   │   └── services.ts                           # 5 core services & deliverables
│   ├── hooks/
│   │   ├── usePageMeta.ts                        # Sets route-specific document.title & meta description
│   │   └── useTheme.ts                           # Manages 'light' | 'dark' class on <html>
│   ├── lib/
│   │   ├── contact.ts                            # Builds tel: and pre-filled wa.me URLs
│   │   ├── selectorEngine.ts                     # Deterministic recommendation logic for GuidedSelector
│   │   └── utils.ts                              # cn() helper (clsx + tailwind-merge)
│   ├── pages/
│   │   ├── AboutPage.tsx                         # Route: /about
│   │   ├── ContactPage.tsx                       # Route: /contact (RHF + Zod form + Map Toggle)
│   │   ├── HomePage.tsx                          # Route: /
│   │   ├── NotFoundPage.tsx                      # Route: *
│   │   ├── ProductsPage.tsx                      # Route: /products (?category= filter)
│   │   ├── ServicesPage.tsx                      # Route: /services
│   │   └── TestimonialsPage.tsx                  # Route: /testimonials (5-card Gallery + Lightbox + Quotes)
│   ├── schemas/
│   │   └── callbackSchema.ts                     # Zod schema for /contact callback form
│   ├── types/
│   │   └── index.ts                              # Shared TypeScript interfaces
│   ├── App.tsx                                   # BrowserRouter + Route definitions + ScrollToTop
│   ├── index.css                                 # @import "tailwindcss"; + @custom-variant dark + DESIGN.md tokens
│   └── main.tsx                                  # React 19 createRoot entry
├── index.html                                    # Google Fonts (Space Grotesk/DM Sans/JetBrains Mono), OG tags, JSON-LD
├── tsconfig.json
├── vercel.json                                   # SPA rewrite rules + asset caching
└── vite.config.ts                                # Vite + @tailwindcss/vite + @ path alias

```

---

## 3. Tailwind CSS v4 & Dark Mode Setup

### `src/index.css` Configuration

Tailwind v4 uses CSS-first configuration without a legacy `tailwind.config.js` file. Load `Space Grotesk`, `DM Sans`, and `JetBrains Mono` in `index.html`, enable class-based dark mode, and bind `DESIGN.md`'s Space Indigo + Bright Lemon palette tokens:

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg-canvas: #ffffff;
  --bg-surface: #ffffff;
  --bg-muted: #f4f5f8;
  --text-primary: #000000;
  --text-secondary: #2b2d42;
  --text-muted: #5c667a;
  --border-subtle: #d8dde6;
  --border-strong: #2b2d42;
  --accent-primary: #f8f32b;
  --accent-primary-hover: #eae415;
  --text-on-accent: #000000;
  --accent-secondary: #2b2d42;
  --text-on-secondary: #ffffff;
  --status-success: #15803d;
  --status-warning: #b45309;
  --status-error: #b91c1c;
}

.dark {
  --bg-canvas: #1c1e2e;
  --bg-surface: #2b2d42;
  --bg-muted: #232537;
  --text-primary: #ffffff;
  --text-secondary: #c7cedb;
  --text-muted: #8d99ae;
  --border-subtle: #3e425e;
  --border-strong: #8d99ae;
  --accent-primary: #f8f32b;
  --accent-primary-hover: #eae415;
  --text-on-accent: #000000;
  --accent-secondary: #ffffff;
  --text-on-secondary: #000000;
  --status-success: #4ade80;
  --status-warning: #fbbf24;
  --status-error: #f87171;
}

@theme {
  --color-space-indigo: #2b2d42;
  --color-space-indigo-deep: #1c1e2e;
  --color-lavender-grey: #8d99ae;
  --color-bright-lemon: #f8f32b;
  --color-bright-lemon-hover: #eae415;

  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-muted-surface: var(--bg-muted);
  --color-ink-primary: var(--text-primary);
  --color-ink-secondary: var(--text-secondary);
  --color-ink-muted: var(--text-muted);
  --color-border-subtle: var(--border-subtle);
  --color-border-strong: var(--border-strong);
  --color-accent: var(--accent-primary);
  --color-accent-hover: var(--accent-primary-hover);
  --color-on-accent: var(--text-on-accent);
  --color-secondary-accent: var(--accent-secondary);
  --color-on-secondary: var(--text-on-secondary);

  --font-display: "Space Grotesk", system-ui, sans-serif;
  --font-sans: "DM Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    background-color: var(--bg-canvas);
    color: var(--text-primary);
    font-family: var(--font-sans);
    @apply antialiased transition-colors duration-200;
  }
  h1, h2, h3, h4 {
    font-family: var(--font-display);
  }
}

```

### Dark Mode & Brand Logo Safeguards

* `useTheme.ts` reads `localStorage.getItem('ips-theme')` (fallback: `window.matchMedia('(prefers-color-scheme: dark)')`) and toggles `.dark` on `document.documentElement`.
* Because `public/ref/logo.jpg` has a solid white background, always render it inside a white pill wrapper (`bg-white px-2.5 py-1.5 rounded-lg border border-border-subtle`) so it remains sharp in dark mode.
* Every `#F8F32B` (`bg-accent`) CTA must pair with `#000000` (`text-on-accent`) or `#2B2D42` text—never white text—and carry a `1.5px solid #000000` (or `#2B2D42`) border in Light Mode.



---

## 4. Coding Rules & Component Contracts

### Rendering & State Boundaries

* **Pure Client-Side SPA:** Never use Next.js conventions (`'use client'`, `next/image`, `next/link`, `process.env.NEXT_PUBLIC_*`). Use `react-router-dom` (`<Link>`, `<NavLink>`, `useSearchParams`) and standard `<img>` elements via `<AssetImage/>`.
* **State Ownership:**
* **Theme:** `useTheme` hook synced with `localStorage`.
* **Product Category Filter (`/products`):** URL query string (`useSearchParams`) so `/products?category=online-ups` works on direct navigation and browser Back/Forward.
* **Guided Power Selector:** Local React state (`propertyType`, `powerProblem`, `selectedLoads[]`) passed into `src/lib/selectorEngine.ts`.
* **Lightbox Modal (`/testimonials`):** Local state (`activeIndex: number | null`) controlling `shadcn/ui` `<Dialog>` with `←` / `→` keyboard navigation.
* **Contact Form (`/contact`):** `react-hook-form` with `zodResolver(callbackSchema)`—submits strictly to local component confirmation state (no external API calls) and renders one-tap `Call` + pre-filled `WhatsApp` buttons.



### `<AssetImage/>` Contract (Zero Broken Images or Invented URLs)

Every image in the application must pass through `src/components/shared/AssetImage.tsx`:

```ts
export interface AssetImageProps {
  src?: string | null;          // Must come from src/data/assets.ts (never external URLs)
  alt: string;
  aspectRatio: '1:1' | '4:3' | '3:4' | '4:5' | '16:9';
  dimensionsLabel: string;      // e.g., "800×600"
  fallbackLabel: string;        // e.g., "Vertiv Online UPS"
  objectPosition?: string;      // e.g., "object-center" to crop phone status bars
  className?: string;
}

```

* When `src` is provided, render `<img src={src} alt={alt} loading="lazy" className={cn("h-full w-full object-cover", objectPosition, className)} />`.
* When `src` is `null` or `undefined` (missing standalone product shots), render a **labeled neutral muted aspect-ratio box**:
`[ 4:3 • 800×600 • Vertiv Online UPS ]` styled with `bg-muted-surface border border-dashed border-border-strong/50 text-ink-secondary`.

### `framer-motion` Guardrails

* Animate only GPU-composited properties (`opacity`, `y`, `scale`) and vector `pathLength` for the Hero Pure Sine Wave protection graphic.
* Always set `viewport={{ once: true, amount: 0.2 }}` on scroll reveals so elements never re-hide or jitter on mobile scroll.
* Wrap the application root in `<MotionConfig reducedMotion="user">` and use `<AnimatePresence>` cleanly for the `/testimonials` Lightbox zoom transition and the Guided Selector recommendation card updates.

### Hard Content & Scope Guards

* **Zero Pricing:** TypeScript interfaces (`ProductItem`, `ServiceItem`) must **not** contain `price`, `mrp`, or `cost` fields.
* **No FAQs:** Do not create any FAQ data files, accordions, or routes.
* **Non-Intrusive Mobile Bar:** `MobileActionBar.tsx` renders only below `md` (`md:hidden`) at `h-14 z-40`, and `Layout.tsx` applies `pb-16 md:pb-0` to `<main>` so footer content is never obscured.

---

## 5. Vercel Deployment Configuration (`vercel.json`)

Create `vercel.json` at the repository root so direct page loads or refreshes on `/about`, `/products`, `/services`, `/testimonials`, and `/contact` resolve to `index.html` without `404` errors, while caching `public/ref/` assets cleanly:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/ref/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}

```
# AGENTS.md — Integrated Power Systems (`upsbatterymart.com`)

Short operating rules for AI coding agents working in this repository. Read `docs/ARCHITECTURE.md`, `docs/PRD.md`, `docs/CONTENT.md`, `docs/STATES.md`, and `docs/DESIGN.md` before making structural or visual changes.

---

## 1. Commands

Defined in `docs/ARCHITECTURE.md` (locked `package.json`; scaffold at repo root if `package.json` is not yet created):

| Task | Command | Notes |
| --- | --- | --- |
| **Install** | `npm install` | Only approved dependencies in `docs/ARCHITECTURE.md` |
| **Dev Server** | `npm run dev` | Runs `vite` |
| **Typecheck** | `npx tsc -b` | TypeScript `^5.7.0` (`strict: true`) |
| **Build** | `npm run build` | Runs `tsc -b && vite build` |
| **Preview** | `npm run preview` | Runs `vite preview` to verify production bundle |
| **Lint** | *Not configured* | Do not run `npm run lint` unless ESLint is added with approval |
| **Tests** | *Not configured* | Do not invent `npm test` scripts; verify via Verification Gate below |

---

## 2. Verification Gate ("Done" Criteria)

Every UI or code change must pass **all** applicable checks before finishing:

1. **Typecheck & Production Build:** Run `npx tsc -b` and `npm run build` with zero errors or warnings.
2. **Headless Browser Check (`375px` & `1440px`):** Serve the production build (`npm run preview`) and verify:
   - Zero console errors, zero uncaught page errors, and zero failed network requests (`404` on `/ref/*` assets).
   - No horizontal overflow at `375px` (mobile) or `1440px` (desktop), and `<main>` clears the `md:hidden` `MobileActionBar` (`pb-16 md:pb-0`).
   - All routes render cleanly: `/`, `/about`, `/products`, `/products?category=online-ups`, `/services`, `/testimonials`, `/contact`, and `*` (404).
3. **Theme & Visual Integrity:** Verify both **Light** and **Dark** modes (`.dark` on `<html>`):
   - WCAG 2.1 AA contrast holds across text and buttons.
   - `logo.jpg` sits inside its white pill wrapper (`bg-white ...`) so it never clashes in dark mode.
   - Missing standalone product images render `<AssetImage/>` labeled neutral muted aspect-ratio boxes—never broken `<img>` tags or external URLs.
4. **Interactive Flows:** Verify `GuidedPowerSelector` state + reset + WhatsApp link encoding, `/products` `?category=` URL sync + empty state, `/testimonials` Lightbox open/`ArrowLeft`/`ArrowRight`/`Escape` close, and `/contact` Zod validation + pure-frontend confirmation card.

---

## 3. Guardrails

### Files & Assets Not to Touch
- **`docs/*.md`:** Do not edit specification docs unless explicitly instructed by the user.
- **`ref/` -> `public/ref/` filenames:** Copy `ref/` into `public/ref/` and preserve exact filenames, casing, spaces, and spelling (including `little start children hospital.jpg`). Never rename or delete original assets in `ref/`.
- **`ref/visiting card.jpg`:** Reference-only; never render on public pages.
- **`package.json` dependencies:** Locked to `docs/ARCHITECTURE.md` (Vite, React 19, TypeScript, `react-router-dom`, Tailwind v4, `shadcn/ui` Radix primitives, `lucide-react`, `framer-motion`, `react-hook-form`, `zod`). Do **not** install extra packages (`axios`, `swiper`, `react-icons`, etc.) without approval.

### Shared Tokens & Single Sources of Truth (Never Hardcode)
- **Theme, Colors & Typography Tokens:** Define once in `src/index.css` via Tailwind v4 `@theme` and `@custom-variant dark (&:where(.dark, .dark *));`—never scatter raw hex values or font stacks in components.
- **Asset Paths & Cropping:** Centralize every `/ref/*` path in `src/data/assets.ts` and render all images exclusively through `src/components/shared/AssetImage.tsx`.
- **Business & Contact Info:** Keep phone (`+91-9652742757`), email (`ipowersys@yahoo.com`), addresses, and Map/FB URLs in `src/data/company.ts`; build `tel:` and pre-filled `wa.me` links only via `src/lib/contact.ts`.
- **Catalog, Services, Installations & Selector Logic:** Keep data in `src/data/{products,services,installations}.ts` and matching rules in `src/lib/selectorEngine.ts`.
- **Routing & Styling Rules:** Pure client-side SPA (`react-router-dom`, standard `<img>`); never use Next.js APIs (`'use client'`, `next/image`, `next/link`). Animate only GPU-composited properties (`opacity`, `y`, `scale`, and SVG `pathLength`) with `viewport={{ once: true, amount: 0.2 }}` and `<MotionConfig reducedMotion="user">`.
- **Resolved Design & Scope Contract:** Use `docs/DESIGN.md` colors (Space Indigo `#2B2D42`, Deep `#1C1E2E`, Bright Lemon `#F8F32B` with `#000000` text) and typography (`Space Grotesk`, `DM Sans`, `JetBrains Mono`) paired with the 6-page SPA, 3-step `GuidedPowerSelector`, 6 product categories (including `CVT` and `Lithium Batteries`), 5 installation gallery cards + 3 quotes, and pure-frontend Contact card + Map toggle.

### Hard Content & Scope Guards
- **Zero pricing:** Never add `price`, `mrp`, `cost`, EMI calculators, or rupee estimates.
- **No e-commerce / backend:** No cart, checkout, auth, database, CMS, or auto-popping chat widgets.
- **No FAQs or blogs:** Do not create FAQ accordions, FAQ sections, or `/blog` routes.
- **Copy rules:** Follow `docs/CONTENT.md`—plain English first, headlines `< 12` words, and zero banned AI clichés (`elevate`, `seamless`, `unlock`, `next-gen`, `cutting-edge`, `bespoke`, `world-class`, etc.).

### When to Stop & Ask vs. Proceed
- **Proceed autonomously:** Implementing components, pages, routes, types, responsive fixes, accessibility attributes, and verification runs that match `docs/`.
- **Stop and ask the user before proceeding if:**
  1. A new unresolved contradiction appears between `docs/*.md` files.
  2. A task requires installing any npm package not in `docs/ARCHITECTURE.md`.
  3. A task requests backend endpoints, CMS/database setup, pricing, or changing verified contact details/addresses.

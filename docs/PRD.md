# PRD.md — Scope, Sitemap & Interactive Flows

**Project:** Integrated Power Systems (`[https://upsbatterymart.com/](https://upsbatterymart.com/)`)

**Stack:** Multi-Page React SPA (`react-router-dom`), Tailwind CSS (Light + Dark Mode), Static Frontend (No Backend/CMS)

**Primary Contact:** Laxman.V | `+91-9652742757` | `ipowersys@yahoo.com`

---

## 1. Goal & Target Audience

### Primary Business Goal

Convert non-technical homeowners, retail shop owners, and healthcare administrators across Telangana into direct phone calls (`+91-9652742757`) or pre-filled WhatsApp inquiries without displaying prices or overwhelming visitors with electrical jargon.

### Target Audience Personas

1. **Homeowners & Apartment Residents:** Need quiet, dependable backup for fans, lights, Wi-Fi, TVs, and refrigerators during power cuts, or voltage protection for home appliances.
2. **Retail Shopkeepers & Small Offices:** Need uninterrupted power for billing counters, computers, barcode scanners, and CCTV cameras—and do not know kVA or battery Ah ratings.
3. **Hospital & Diagnostic Lab Administrators:** Need zero-transfer-time Online UPS systems, isolation transformers, and high-capacity 3-phase servo stabilizers backed by proven hospital installations and fast emergency AMC support.



### #1 Primary Action Per Page

| Page | Route | #1 Primary User Action |
| --- | --- | --- |
| **Home** | `/` | Complete the **Guided Power Selector** (or tap **Call Now**) to get matched to a product category and call `+91-9652742757`. |
| **About** | `/about` | Verify 10+ years of local credibility and hospital track record, then call `+91-9652742757` for a free site load check. |
| **Products** | `/products` | Filter by category (`Online UPS`, `Servo Stabilizers`, `CVT`, `Inverters`, `Batteries`, `Solar`), pick a product/brand, and tap **Call / WhatsApp to Confirm Capacity**. |
| **Services** | `/services` | Select a service (`Free Load Check`, `Installation`, `AMC`, `Battery Buyback`, `Emergency Repair`) and initiate a direct call/WhatsApp request. |
| **Testimonials** | `/testimonials` | Inspect real hospital installation photos in the **Lightbox Modal** and tap **Call for Similar Setup**. |
| **Contact** | `/contact` | Call `+91-9652742757`, open WhatsApp, view the Mancherial Google Map location, or submit the frontend callback validation form. |

---

## 2. Sitemap & Routes

All routes share a persistent `<Layout/>` wrapper containing the Top Announcement Bar, Sticky Header (with Light/Dark Mode toggle and `Call` CTA), Main `<Outlet/>`, Global Footer, and a non-intrusive Mobile Bottom Action Bar.

| Route | Component | Page Title (`document.title`) | Purpose |
| --- | --- | --- | --- |
| `/` | `HomePage` | `Integrated Power Systems | Online UPS, Servo Stabilizer, Inverters & Batteries in Mancherial` | Primary landing page: animated hero, 3-step interactive product selector, 6 product categories, 5 service pillars, and hospital trust proof. |
| `/about` | `AboutPage` | `About Integrated Power Systems | 10+ Years Powering Homes & Hospitals` | Company history (10+ years), leadership (Laxman.V), multi-brand neutrality, and Mancherial/Hyderabad service presence.

 |
| `/products` | `ProductsPage` | `Online UPS, Servo Stabilizers, CVT, Inverters, Batteries & Solar | Integrated Power Systems` | Full filterable catalog across 6 categories with brand breakdowns, plain-English use cases, and direct Call/WhatsApp selection CTAs (zero pricing). |
| `/services` | `ServicesPage` | `Free Load Calculation, UPS Installation, AMC & Battery Buyback | Integrated Power Systems` | Detailed breakdown of all 5 field services with direct booking CTAs. |
| `/testimonials` | `TestimonialsPage` | `Hospital Installations & Client Testimonials | Integrated Power Systems` | Verified installation gallery (Gowthami, Little Star, Thirupati, Sahasra Care Hospitals) with full-screen zoom Lightbox + client feedback cards.

 |
| `/contact` | `ContactPage` | `Contact Integrated Power Systems Mancherial | +91-9652742757` | Direct phone/WhatsApp/email cards, Mancherial & Hyderabad addresses, Google Maps link/embed, and frontend callback form.

 |
| `*` | `NotFoundPage` | `Page Not Found | Integrated Power Systems` | Clean fallback screen with quick navigation back to `/` and `/products` plus direct phone CTA. |

---

## 3. Section-by-Section Outline

### Global Chrome (All Routes)

1. **Top Announcement Bar:**
* Displays `10+ Years of Trusted Power Backup & Voltage Protection Across Telangana | Free Site Load Check: +91-9652742757`.


2. **Sticky Header (`<Navbar/>`):**
* **Left:** Brand logo (`ref/logo.jpg`) wrapped in a crisp white rounded badge (`bg-white p-1.5 rounded-md`) so the logo stays legible in both Light and Dark modes.


* **Center:** Nav links (`Home`, `About`, `Products`, `Services`, `Testimonials`, `Contact`) with active route indicator + mobile hamburger drawer.
* **Right:** **Theme Toggle Button** (Sun/Moon icon switching Light/Dark mode) + Primary `Call +91-9652742757` button.


3. **Non-Intrusive Mobile Bottom Bar (`md:hidden`):**
* Slim fixed bottom bar (`h-14`, `z-40`) with two equal-width actions: **Call Now** (`tel:+919652742757`) and **WhatsApp** (`[https://wa.me/919652742757](https://wa.me/919652742757)`).
* Main page wrapper includes bottom padding (`pb-16 md:pb-0`) so the bar never covers footer links or content. No auto-popping chat bubbles.


4. **Global Footer (`<Footer/>`):**
* 4-column grid: Brand summary & tagline, Quick Links, Product Categories, and Full Contact & Legal details (Mancherial showroom address, Hyderabad service point, Phone, Email, Google Maps link, Facebook link, copyright).





---

### Page 1: Home (`/`)

1. **Hero Section:**
* **Left Column:** Eyebrow badge (`10+ YEARS OF RELIABLE POWER SOLUTIONS`), H1 headline (under 12 words), plain-English subheadline, primary `Call Now: +91-9652742757` button, secondary `Help Me Choose a Product` smooth-scroll button, and a subtle `Ask on WhatsApp` text link (staggered GPU entrance via Framer Motion).
* **Right Column:** Animated Power-Protection Showcase framing the cropped `ref/ref.jpg` (or `ref/thirupati hospital 2.jpg`) visual alongside a live animated Pure Sine Wave / 0 ms Transfer-Time SVG waveform and anchored Space Indigo status bar (`Pure Sine Wave` • `0 ms Transfer` • `Trusted by Leading Hospitals`—no floating/tilted pills over the image).




2. **Trust Strip:**
* 4-item horizontal bar (`10+ Years Serving Telangana`, `Trusted by Leading Multi-Speciality Hospitals`, `Free On-Site Load Calculation`, `Fast Emergency Breakdown Support`).


3. **Interactive Guided Power Selector (`#product-selector`):**
* **Step 1 (Property Type):** Radio cards (`Home / Apartment`, `Retail Shop / Office`, `Hospital / Diagnostic Lab`, `Factory / Commercial Building`).
* **Step 2 (Power Problem):** Radio cards (`Frequent Power Cuts`, `Low or Fluctuating Voltage`, `Zero-Second Backup for Sensitive Machines`, `Old Battery Not Holding Charge`, `Lower Monthly Electricity Bills`).
* **Step 3 (Appliances / Load Checklist — Multi-Select):** Checkboxes tailored to help non-technical users (`Lights & Ceiling Fans`, `Wi-Fi Router, TV & Fridge`, `Billing Computer, Printer & CCTV`, `Air Conditioners / Heavy Motors`, `ICU / Lab / Medical Machines`).
* **Live Recommendation Output Card:** Dynamically displays the recommended product category & brand options on a Space Indigo (`#2B2D42`) instrument card, summarizes the user's selected items, and provides a one-tap **Call `+91-9652742757` to Confirm Exact kVA/Ah** button (`#F8F32B` fill, `#000000` text) plus a **Send Selection on WhatsApp** button (pre-filled with their chosen property, problem, and appliances).


4. **Product Categories Grid:**
* 6 cards (`3×2` desktop grid: `Online UPS`, `Servo Stabilizers`, `CVT`, `Inverters`, `Batteries (Tubular, SMF & Lithium)`, `Solar Systems`) listing authorized brands (`Elnova`, `Vertiv`, `Fuji (Consul)`, `Microtek`, `Exide`, `Amaron`, `Quanta`), plain-English benefits, and `Explore Category` links to `/products?category=<slug>`.


5. **Key Services Strip:**
* 5 concise cards (`Free Site Load Calculation`, `On-Site Installation`, `Annual Maintenance Contracts (AMC)`, `Old Battery Buyback & Exchange`, `Emergency Breakdown Support`) linking to `/services`.


6. **Hospital Proof Spotlight:**
* Side-by-side feature highlighting `Gowthami Multi Speciality Hospital, Armoor (20 kVA Online UPS)` and `Thirupati Hospital, Mancherial (160 kVA 3-Phase Oil-Cooled Servo Stabilizer)`, with CTA `View All Real Installations` (`/testimonials`).





---

### Page 2: About (`/about`)

1. **Page Header:** Headline (`10+ Years of Keeping Homes, Shops, and Hospitals Powered`) + subheadline.
2. **Company Story & Leadership Split Section:**
* Narrative on 10+ years of service led by `Laxman.V`, multi-brand objectivity (no single-brand lock-in), and visual showcase using `ref/services and products.jpg` (cropped `1:1`).




3. **3 Core Commitments Grid:**
* `Honest Capacity Sizing`, `Hospital-Grade Reliability`, and `Local Accountability (Mancherial & Hyderabad)`.




4. **Authorized Brands Matrix:**
* Clean grid of brands carried across UPS, Stabilizers, Inverters, and Batteries (`Elnova`, `Vertiv`, `Fuji (Consul)`, `Microtek`, `Exide`, `Amaron`, `Quanta`).


5. **Direct Call Banner:** Prompting visitors to call `+91-9652742757` for a free site load visit.

---

### Page 3: Products (`/products`)

1. **Page Header & Reassurance Note:**
* Explains that prices are omitted intentionally so customers never buy the wrong kVA or Ah capacity—every inquiry includes free load sizing guidance.


2. **Sticky Category Filter Bar:**
* Filter pills: `All Products`, `Online UPS`, `Servo Stabilizers`, `CVT`, `Inverters`, `Batteries`, `Solar Systems` (syncs with URL query param `?category=`).


3. **Product & Brand Cards Grid:**
* Each card displays:
* Verified photo (where available in `ref/`) OR a **labeled neutral muted aspect-ratio fallback box** (e.g., `[ 4:3 • 800×600 • Vertiv Online UPS ]`)—zero invented URLs.
* Product/Brand Name & Category Tag.
* `"Best For"` plain-English use case (e.g., *Hospitals, Diagnostic Labs, Server Rooms*).
* Key technical highlights (e.g., *3-Phase Input / 1-Phase Output, Isolation Transformer Compatible*).


* **Primary CTA:** `Call +91-9652742757 for Sizing` (`tel:+919652742757`).
* **Secondary CTA:** `Ask on WhatsApp` (pre-filled with that specific product/brand name).




4. **Mini Guided Selector Banner (Bottom of Page):**
* Simple bottom CTA banner linking directly to `/#product-selector` (`"Not sure which capacity fits? Use our 3-Step Power Selector"`) alongside a direct Call button.



---

### Page 4: Services (`/services`)

1. **Page Header:** Headline (`End-to-End Installation, Maintenance & Battery Services`) + subheadline.
2. **5 Detailed Service Blocks (Alternating / Structured Layout):**
* `1. Free Site Load Calculation`
* `2. Professional On-Site Installation` (paired with `ref/thirupati hospital 2.jpg` showing clean rack & wiring execution)
* `3. Annual Maintenance Contracts (AMC)`
* `4. Old Battery Buyback & Exchange`
* `5. Emergency Breakdown & Repair Support`
* Each block lists *What's Included*, *Who It's For*, and direct `Call +91-9652742757` + `WhatsApp` buttons; Services #1, #3, #4, #5 use crisp `lucide-react` icons and numbered spec blocks (no empty grey placeholder boxes for abstract services).



---

### Page 5: Testimonials & Installations (`/testimonials`)

1. **Page Header:** Headline (`Trusted by Leading Hospitals, Clinics & Businesses`) + subheadline.
2. **Verified Hospital Installations Gallery (Interactive Lightbox Grid):**
* 5 installation cards backed by real `ref/` photos:
1. `Gowthami Multi Speciality Hospital — Armoor` (`20 kVA 3-Phase Input / 1-Phase Output Elnova Online UPS`, Installed `23 July 2025` — `ref/gowthami multi speciality hospital.jpg`)


2. `Little Star Children Hospital — Kothagudem` (`10 kVA Elnova Online UPS with Isolation Transformer & Exide Powersafe Batteries`, Installed `10 July 2025` — `ref/little start children hospital.jpg`)


3. `Thirupati Hospital — Mancherial` (`160 kVA 3-Phase Oil-Cooled Servo Stabilizer` — `ref/thirupati hospital.jpg`)


4. `Thirupati Hospital — Mancherial (UPS Room)` (`Dual Elnova Online UPS Systems with Exide Powersafe Battery Racks` — `ref/thirupati hospital 2.jpg`)


5. `Sahasra Care Hospitals — CCC Corner` (`Online UPS & Battery Backup System` — `ref/sahasra care hospitals ccc corner.jpg`)




* Each image card includes a subtle zoom indicator (`Click to Enlarge`) that triggers the **Full-Screen Lightbox Modal**.


3. **Client Feedback Quotes Grid:**
* 3-column structured review cards highlighting hospital & commercial project outcomes.


4. **Installation Inquiry CTA Banner:**
* `Need a Similar Setup for Your Hospital, Shop, or Home? Call +91-9652742757`.



---

### Page 6: Contact (`/contact`)

1. **Page Header:** Headline (`Talk Directly With Our Power Backup Experts`) + subheadline.
2. **Two-Column Contact Layout:**
* **Left Column (Direct Channels & Locations):**
* Direct Phone Card (`+91-9652742757` — `Laxman.V`)


* WhatsApp Direct Card (`Chat on WhatsApp`)
* Email Card (`ipowersys@yahoo.com`)


* Mancherial Showroom Address (`H.No: 6-76, Opp: Kotak Mahindra Bank, Market Rd, Iqbal Ahmed Nagar, Mancherial, Telangana 504208`) + `Open in Google Maps` button
* Hyderabad Service Point Address (`P No: 889, Asbestos Colony, Jagathgiri Gutta, Hyderabad 500 037`)


* Facebook Page Link (`[facebook.com/IntegratedPowerSystems.IPS](https://facebook.com/IntegratedPowerSystems.IPS)`)


* **Right Column (Frontend Callback Validation Form):**
* Inputs: `Your Name`, `Phone Number`, `City / Area`, `Property Type`, `Product / Service Needed`.
* Pure frontend validation and confirmation card (detailed in Section 4).




3. **Location Map Section:**
* Static Mancherial showroom card rendered by default (zero external requests on initial page load) with a **"Load Interactive Map"** / **"Hide Map"** toggle that mounts the Google Maps `<iframe loading="lazy">` centered on `18.8777119, 79.4464592` (`Market Rd, Mancherial, Telangana 504208`), plus an **"Open in Google Maps"** external button.



---

## 4. Interactive Flows & State Behavior

### Flow A: Light / Dark Mode Theme Toggle

* **Trigger:** Sun/Moon icon button in the Header (`aria-label="Toggle dark mode"`).
* **State & Persistence:**
* Reads initial preference from `localStorage.getItem('ips-theme')`, falling back to `window.matchMedia('(prefers-color-scheme: dark)')`.
* Toggles the `dark` class on `document.documentElement` (`<html>`) and writes `'light' | 'dark'` to `localStorage`.


* **Visual Safeguards:**
* Dual-mode palette uses `DESIGN.md` Space Indigo (`#2B2D42`, deep canvas `#1C1E2E`) and Bright Lemon (`#F8F32B` paired strictly with `#000000` text) in Dark Mode, and `#FFFFFF` / `#F4F5F8` / `#2B2D42` in Light Mode.


* `ref/logo.jpg` is always rendered inside a white container pill (`bg-white px-2.5 py-1.5 rounded-lg`) so its white background never clashes in dark mode.





### Flow B: Guided Power Selector (Home Page)

* **Inputs:**
* `propertyType`: `'home' | 'shop' | 'hospital' | 'industrial'` (default: `'home'`)
* `powerProblem`: `'outages' | 'voltage' | 'zero-transfer' | 'battery' | 'solar'` (default: `'outages'`)
* `appliances`: `string[]` (multi-select checkboxes; optional)


* **Recommendation Rules Engine (Deterministic Client-Side Logic — Priority Order):**
1. If `powerProblem === 'solar'` → Recommends **Rooftop Solar Power System (On-Grid / Off-Grid / Hybrid)**.
2. Else if `powerProblem === 'battery'` → Recommends **Amaron, Exide, Amaron Quanta, or Lithium Batteries (with Old Battery Buyback)**.
3. Else if `powerProblem === 'voltage'` → Recommends **Servo Voltage Stabilizer** (`Single-Phase` for Home/Shop; `Three-Phase Air/Oil-Cooled` for Hospital/Industrial), or **CVT (Constant Voltage Transformer)** when protecting compact sensitive electronics without heavy motors.
4. Else if `powerProblem === 'zero-transfer'` OR `propertyType === 'hospital'` OR `appliances` includes `'ICU / Lab / Medical Machines'` → Recommends **Online UPS System (Elnova, Vertiv, Fuji/Consul, Microtek)** + notes **Isolation Transformer** option for medical loads.
5. Else if `appliances` includes `'Air Conditioners / Heavy Motors'` → Recommends **High-Capacity Heavy-Duty Inverter / Three-Phase Servo Stabilizer or Online UPS** (advises free on-site load check for starting-surge sizing).
6. Else if `appliances` includes `'Billing Computer, Printer & CCTV'` → Recommends **Online UPS System** (zero-transfer protection for billing & IT loads).
7. Default (`powerProblem === 'outages'` for Home/Shop) → Recommends **Exide or Microtek Inverter + Tubular or Lithium Battery**.


* **Output Actions:**
* Primary button: `Call +91-9652742757 to Confirm Capacity` (`href="tel:+919652742757"`).
* Secondary button: `Send My Selection on WhatsApp` (`[https://wa.me/919652742757?text=](https://wa.me/919652742757?text=)...` dynamically URI-encoding the user's selected property, problem, appliances, and recommended category).



### Flow C: Product Category Filter (`/products`)

* **Controls:** Horizontal filter tabs (`All`, `Online UPS`, `Servo Stabilizers`, `CVT`, `Inverters`, `Batteries`, `Solar Systems`).
* **Behavior:**
* Syncs with URL search params (`useSearchParams`) so deep links from the Home page (e.g., `/products?category=online-ups`) open directly to that category.
* Instant client-side filtering with smooth layout transition and item count badge.



### Flow D: Installation Photo Lightbox Modal (`/testimonials`)

* **Trigger:** Clicking any installation photo card on `/testimonials`.
* **Modal Contents:**
* Full-resolution cropped image (`max-h-[80vh] object-contain`), installation title, client location, system specs, installation date (where applicable), and close (`×`) button.


* **Controls & Accessibility:**
* Previous (`←`) and Next (`→`) buttons to cycle through all 5 installation photos.
* Closes on `Escape` key press, clicking the backdrop overlay, or clicking the `Close` button.
* Locks background body scroll (`overflow-hidden`) while open.



### Flow E: Contact Page Callback Form (Option A — Pure Frontend)

* **Fields & Validation:**
* `name`: Required, minimum 2 characters.
* `phone`: Required, validated as a 10-digit Indian mobile number (strips spaces/`+91` prefix before checking `/^[6-9]\d{9}$/`).
* `city`: Optional text input (placeholder: `e.g., Mancherial, Armoor, Karimnagar`).
* `propertyType`: Select dropdown (`Home`, `Shop / Office`, `Hospital / Clinic`, `Factory / Commercial`).
* `requirement`: Select dropdown (`Online UPS`, `Servo Stabilizer`, `CVT`, `Inverter`, `Batteries / Lithium / Exchange`, `Solar System`, `AMC / Repair`).


* **Failure / Validation State:**
* Inline red/amber field error messages beneath invalid fields; prevents submission until `name` and `phone` are valid.


* **Success State (No Backend Call):**
* Replaces form with a clean confirmation card displaying the submitted summary, a reassurance message (`"Thank you, [Name]! Your request is ready. Tap below to connect immediately with Laxman.V on Call or WhatsApp."`), a primary **Call `+91-9652742757` Now** button, a pre-filled **Send Details via WhatsApp** button, and a `Submit Another Request` reset link.



---

## 5. Out of Scope (Non-Goals)

To keep the build fast, focused, and easy for customers to use, the following are strictly **excluded**:

* **No Product Pricing or Rupee Estimates:** Never display product prices, MRP, discounts, or EMI calculators.
* **No FAQ Sections or FAQ Pages:** Do not add accordion FAQs anywhere in the site.
* **No E-Commerce Cart or Online Checkout:** No "Add to Cart", wishlist, quantity steppers, or payment gateway integration.
* **No Backend Database, Auth, or CMS:** No user login, customer accounts, admin dashboard, or headless CMS integration.
* **No Auto-Popping Live Chat Widgets:** WhatsApp is provided strictly via clean buttons and the subtle mobile bottom bar—never an intrusive floating popup window.
* **No Blog or News Engine:** No `/blog` route or article publishing system.
* **No Invented Stock Images or External URLs:** Missing product images must exclusively use labeled neutral grey aspect-ratio boxes with exact pixel dimensions.
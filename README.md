# 📱 SR Communication — Digital Showroom & Smartphone Storefront

Official web platform for **SR Communication**, an authorized smartphone, audio, tablet, smartwatch, and electronics retail showroom in **Shalimar Garden Extension-2, Sahibabad, Ghaziabad, UP 201005** (serving customers for 15+ years).

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, and **TypeScript**, the application prioritizes instant static page delivery, rich local SEO structured data, an interactive **0% Downpayment & EMI Calculator**, multi-angle device inspection, and direct **WhatsApp showroom reservations**.

---

## 📋 Table of Contents

- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Routes & Pages](#-routes--pages)
- [Interactive Components Architecture](#-interactive-components-architecture)
- [Product Catalog & Data Layer](#-product-catalog--data-layer)
- [SEO & Structured Data (JSON-LD)](#-seo--structured-data-json-ld)
- [Sanity CMS Configuration](#-sanity-cms-configuration)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts & Catalog Automation](#-available-scripts--catalog-automation)
- [Showroom & Business Details](#-showroom--business-details)

---

## ✨ Key Features

### 🛍️ Storefront & Catalog Experience
- **Hero Flagship Showcase Switcher:** Interactive flagship switcher highlighting Apple iPhone 18 Pro Max, Samsung Galaxy S27 Ultra 5G, iPhone 17 Pro Max, and Galaxy S26 Ultra 5G with starting 0% EMI rates and direct spec links.
- **Department & Brand Navigation:** Dedicated showcase tiles for **Smartphones**, **Earbuds & Audio**, **Smartwatches**, **Tablets & iPads**, and **Accessories**, alongside authorized brand badges (`Apple`, `Samsung`, `Vivo`, `OnePlus`, `Nothing`, `Xiaomi`, `Realme`, `Oppo`).
- **Interactive Inventory Explorer (`CatalogSection`):** Filter **61 verified products** across categories, brands, and budget tiers (`Under ₹25k`, `₹25k - ₹50k`, `₹50k - ₹1L`, `₹1L+ Flagships`), plus sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Highest Rated`).
- **Quick View Modal:** Inspect key specs (display, processor, camera, battery), pricing, EMI estimates, and WhatsApp booking actions without leaving the catalog grid.
- **Multi-Angle Gallery & Zoom Lightbox:** Individual product pages feature an interactive multi-angle viewer (`Front View`, `Back View`, `Camera & Profile`, `Side Angle`) and a portaled full-screen zoom lightbox.

### 💳 Interactive 0% EMI Calculator (V2)
- **Quick Flagship Presets:** One-click price pre-fill for popular flagship and value devices.
- **Dual Price Controls:** Synchronized range slider (`₹10,000` – `₹2,00,000`) and direct numeric rupee input (`₹5,000` – `₹3,00,000` clamped range).
- **Finance Partner Schemes:** Interactive tabs for **Bajaj Finserv** (`8/0 & 10/2 Scheme`), **IDFC First Bank** (`Easy Buy 0% EMI`), **HDFC Bank / Cards** (`Credit/Debit Card No-Cost`), and **TVS Credit / Home** (`First-Time Buyer Scheme`).
- **Full Cost Breakdown:** Calculates spot downpayment (`0%`, `15%`, `25%`, `33%`, `50%`), financed loan principal, monthly installment across `3`–`24` month tenures, total payable amount, standard `14% p.a.` interest saved, and in-store KYC checklist (Aadhaar OTP, PAN, NetBanking/Debit Card mandate).
- **Pre-Filled WhatsApp Eligibility Request:** Opens a formatted summary directly in WhatsApp for 15-minute showroom approval checks.

### 🔍 Search, Cart & Showroom Contact Flows
- **Instant Global Search (`⌘K` / `Ctrl+K`):** Live search modal filtering across model name, brand, category, and processor specs with quick brand filter pills.
- **WhatsApp-Powered Cart Drawer:** `localStorage`-backed cart (`sr_cart`) with live navbar counter badge, quantity management, subtotal calculation, and one-click formatted WhatsApp order checkout.
- **Mobile Navigation Drawer:** Slide-out drawer (`ClientPortal` to `document.body`) tailored for smaller screens so navbar actions stay compact without horizontal overflow.
- **Interactive Contact & Reservation Form:** Balanced 2×2 showroom info cards, click-to-call helplines, priority WhatsApp desk, Metro/Road transit guide, expandable FAQ accordion, and a VIP reservation form routed to WhatsApp.

---

## 🚀 Tech Stack

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| **Framework** | [Next.js](https://nextjs.org/) | `16.3.8` (App Router, Turbopack, SSG) |
| **UI Library** | [React](https://react.dev/) & React DOM | `19.2.8` |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | `^5` (`strict: true`, path alias `@/*`) |
| **Styling** | Custom Vanilla CSS + Tailwind CSS v4 | Design tokens & glassmorphism in [`src/app/globals.css`](src/app/globals.css), `@tailwindcss/postcss` `^4` |
| **CMS SDK** | [Sanity](https://www.sanity.io/) & `next-sanity` | `sanity` `^5.31.2`, `next-sanity` `^13.3.4`, `@sanity/vision`, `@sanity/image-url` |
| **Image & Catalog Tooling** | `jimp` & `googlethis` | Catalog automation & asset processing scripts |
| **Linting** | ESLint | `^9` (`eslint-config-next` `16.3.8` Core Web Vitals + TypeScript) |

---

## 🗺️ Routes & Pages

All application routes live under `src/app/`:

| Route | Source File | Rendering | Description |
| --- | --- | --- | --- |
| `/` | [`src/app/page.tsx`](src/app/page.tsx) | Static | Main storefront: Hero switcher, Categories, Brands, Interactive Catalog, 0% EMI Calculator, Trade-In banner, FAQs, and Showroom Map. |
| `/product/[slug]` | [`src/app/product/[slug]/page.tsx`](src/app/product/[slug]/page.tsx) | SSG (61 paths) | Pre-rendered product detail page with gallery lightbox, color chips, spec table, `ProductEmiWidget`, WhatsApp/Cart actions, and related products. |
| `/store` | [`src/app/store/page.tsx`](src/app/store/page.tsx) | Static | Dedicated interactive Google Maps embed and turn-by-turn showroom directions. |
| `/contact` | [`src/app/contact/page.tsx`](src/app/contact/page.tsx) | Static | Showroom address, Metro/parking guide, voice helplines, WhatsApp priority desk, GSTIN credentials, interactive reservation form, and FAQs. |
| `/about` | [`src/app/about/page.tsx`](src/app/about/page.tsx) | Static | Brand heritage since 2011, trust metrics, founder profiles (**Sanjeev Kumar Jha** & **Ajit Kumar Poddar**), 4 Customer Pillars, and authorized brand badges. |
| `/privacy` | [`src/app/privacy/page.tsx`](src/app/privacy/page.tsx) | Static | Privacy Policy aligned with India's **DPDP Act 2023** & **IT Act 2000**, KYC partner disclosures, and statutory Grievance Redressal Officer details. |
| `/terms` | [`src/app/terms/page.tsx`](src/app/terms/page.tsx) | Static | Terms & Conditions covering sealed factory stock, 24–48 hr DOA rules, market pricing variance, 0% EMI subvention, and exchange declarations. |
| `/robots.txt` | [`src/app/robots.ts`](src/app/robots.ts) | Metadata Route | Allows crawling across `/` and points search engines to `https://srcommunication.in/sitemap.xml`. |
| `/sitemap.xml` | [`src/app/sitemap.ts`](src/app/sitemap.ts) | Metadata Route | Generates URLs and priorities for all static pages and all 61 product detail pages. |

---

## 🧩 Interactive Components Architecture

All client-side interactive UI lives in [`src/components/InteractiveElements.tsx`](src/components/InteractiveElements.tsx) (`"use client"`), using a shared `ClientPortal` wrapper (`createPortal(..., document.body)`) for overlays so modals and drawers stay above sticky navigation bars:

- `NavIcons` — Header search trigger (`⌘K`/`Ctrl+K`), WhatsApp button, real-time cart badge (`cart-updated` custom event), and mobile slide-out drawer.
- `SearchModal` — Fullscreen search overlay with brand chips and spec/model filtering.
- `CartDrawer` — Slide-over cart management drawer with WhatsApp checkout formatter.
- `CatalogSection` — Category/brand/price/sort filtering and Quick View modal.
- `EmiCalculator` — Home page 0% EMI & downpayment estimator with bank schemes and preset flagships.
- `ProductGalleryViewer` — Multi-angle stage, thumbnails, and portaled lightbox zoom modal.
- `ProductEmiWidget` — Compact per-product 0% EMI tenure selector (`3`, `6`, `9`, `12` months) for `/product/[slug]`.
- `ProductActions`, `AddToCartButton`, `MiniAddToCartButton` — Cart persistence and instant WhatsApp booking helpers.
- `HeroShowcaseSwitcher` — Interactive tabbed flagship switcher in the hero section.
- `ContactForm` & `ContactFaqAccordion` — VIP callback/reservation form and interactive FAQ toggles on `/contact`.
- `NewsletterForm` — Launch deals capture form in the global footer (`src/app/layout.tsx`).

---

## 📦 Product Catalog & Data Layer

- **Primary Catalog Source:** [`src/data/products.ts`](src/data/products.ts) and [`src/data/products.json`](src/data/products.json) (auto-generated by `scripts/update-catalog.mjs`).
- **Department & Brand Strips:** [`src/data/categories.ts`](src/data/categories.ts) defines `CATEGORIES` and `BRANDS`.
- **Current Inventory Coverage:** **61 verified products** stored locally with assets under `public/products/`:
  - **Categories:** Smartphones (`45`), Earbuds (`5`), Tablets (`4`), Accessories (`4`), Smartwatches (`3`).
  - **Brands:** Apple (`17`), Samsung (`16`), OnePlus (`5`), Nothing (`5`), Vivo (`4`), Realme (`4`), Xiaomi (`4`), Oppo (`3`), Sony (`1`), Anker (`1`), Belkin (`1`).
- **Exported Catalog Helpers (`src/data/products.ts`):**
  - `PRODUCTS`
  - `getAllProducts()`
  - `getProductBySlug(slug)`
  - `getProductsByCategory(category)`
  - `getProductsByBrand(brand)`
  - `getFeaturedProducts()`
  - `searchCatalog(query)`

---

## 🔎 SEO & Structured Data (JSON-LD)

Configured for local search visibility across Shalimar Garden, Sahibabad, Ghaziabad, and East Delhi (`metadataBase: https://srcommunication.in`):

- **Global Metadata (`src/app/layout.tsx`):** Canonical URLs, OpenGraph & Twitter cards, robot crawl directives, and targeted local keywords.
- **Schema.org JSON-LD Rich Snippets:**
  - `MobilePhoneStore` & `WebSite` (`SearchAction`) in [`src/app/layout.tsx`](src/app/layout.tsx)
  - `FAQPage` in [`src/app/page.tsx`](src/app/page.tsx)
  - `Product` (`Offer`, `AggregateRating`, seller info) and `BreadcrumbList` in [`src/app/product/[slug]/page.tsx`](src/app/product/[slug]/page.tsx)
  - `ContactPage` in [`src/app/contact/page.tsx`](src/app/contact/page.tsx)
  - `AboutPage` in [`src/app/about/page.tsx`](src/app/about/page.tsx)

---

## 🗄️ Sanity CMS Configuration

Sanity schemas and client utilities are configured in [`sanity.config.ts`](sanity.config.ts), [`sanity.cli.ts`](sanity.cli.ts), and `src/sanity/`:

- **Active Schemas (`src/sanity/schemaTypes/`):**
  - `product` (`Smartphone / Product`) — Name, slug, hotspot image, price, specs, badge, category, and brand.
  - `category` (`Category`) — Title, description, and category image.
  - `promo` (`Promotional Offer`) — Title, description, CTA button label, image, and theme.
- **Studio Desk Structure (`src/sanity/structure.ts`):** Groups smartphones by brand (`Apple`, `Samsung`, `Vivo`, `OnePlus`, `Nothing`, `Oppo`, `Realme`, `Xiaomi`) alongside categories and promos.
- **Image CDN Allowance:** `next.config.ts` permits remote images from `https://cdn.sanity.io`.
- **Architecture Note:** Currently, storefront routes (`src/app/page.tsx`, `src/app/product/[slug]/page.tsx`, `src/components/InteractiveElements.tsx`, `src/app/sitemap.ts`) read directly from the local static catalog (`src/data/products.ts`) for maximum SSG build speed, and no `src/app/studio` App Router route is mounted yet even though `sanity.config.ts` specifies `basePath: '/studio'`.

---

## 📁 Project Structure

```text
sr_coms/
├── public/
│   ├── products/                   # Local product renders & multi-angle assets
│   ├── ajit.jpg / sanjeev.jpg      # Founder portraits for /about
│   ├── cat_*.png / promo_*.png     # Category & promotional banners
│   └── favicon.png                 # Store brand mark
├── scripts/
│   ├── update-catalog.mjs          # Generates src/data/products.json & products.ts + gallery discovery
│   └── add-latest-models.mjs       # Helper to fetch/stage newer model assets
├── src/
│   ├── app/
│   │   ├── about/page.tsx          # Founders, heritage, 4 pillars & brand partners
│   │   ├── contact/page.tsx        # Contact cards, transit guide, VIP form & FAQs
│   │   ├── privacy/page.tsx        # DPDP Act 2023 & IT Act 2000 Privacy Policy
│   │   ├── product/[slug]/page.tsx # SSG dynamic product pages + JSON-LD
│   │   ├── store/page.tsx          # Interactive Showroom Map page
│   │   ├── terms/page.tsx          # Terms & Conditions, DOA & EMI rules
│   │   ├── globals.css             # Complete styling, responsive rules & animations
│   │   ├── layout.tsx              # Root layout, JSON-LD, top bar, navbar & footer
│   │   ├── page.tsx                # Storefront home page
│   │   ├── robots.ts               # robots.txt metadata generator
│   │   └── sitemap.ts              # sitemap.xml generator
│   ├── components/
│   │   └── InteractiveElements.tsx # All interactive client components & modals
│   ├── data/
│   │   ├── categories.ts           # Department tiles & brand badges
│   │   ├── products.json           # JSON product database (61 items)
│   │   └── products.ts             # Typed catalog exports & search/filter helpers
│   └── sanity/
│       ├── lib/                    # client.ts, image.ts, live.ts
│       ├── schemaTypes/            # product.ts, category.ts, promo.ts, index.ts
│       ├── env.ts                  # Validated NEXT_PUBLIC_SANITY_* env variables
│       └── structure.ts            # Sanity Studio brand grouping structure
├── next.config.ts                  # Next.js config (cdn.sanity.io image pattern)
├── sanity.config.ts                # Sanity Studio config (basePath: /studio)
├── sanity.cli.ts                   # Sanity CLI configuration
├── tsconfig.json                   # TypeScript config (ES2017, @/* alias)
├── eslint.config.mjs               # ESLint flat config for Next.js + TypeScript
└── package.json
```

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js** `20.x` or newer
- **npm** (bundled with Node.js)

### 1. Clone the repository
```bash
git clone https://github.com/rajakrp18/srcomms.git
cd srcomms
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the project root (required by [`src/sanity/env.ts`](src/sanity/env.ts)):

```env
NEXT_PUBLIC_SANITY_PROJECT_ID="your-sanity-project-id"
NEXT_PUBLIC_SANITY_DATASET="production"
# Optional: defaults to "2026-10-02"
NEXT_PUBLIC_SANITY_API_VERSION="2026-10-02"
```

> **Security Note:** `.env*` files are gitignored via `.gitignore`. Never commit API write tokens or secret keys directly into repository files or scripts.

### 4. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Verify types, linting & production build
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

> **Note for Contributors:** This workspace runs **Next.js 16.3.8** (note [`AGENTS.md`](AGENTS.md)). Consult `node_modules/next/dist/docs/` for version-specific Next.js APIs before making framework changes.

---

## ⚙️ Available Scripts & Catalog Automation

### Standard `npm` Scripts (`package.json`)
| Command | Action |
| --- | --- |
| `npm run dev` | Starts Next.js development server (`next dev`) |
| `npm run build` | Compiles production bundle & pre-renders static and SSG product routes (`next build`) |
| `npm run start` | Serves the compiled production build (`next start`) |
| `npm run lint` | Runs ESLint (`eslint`) across the project |
| `npm run update-catalog` | Runs [`scripts/update-catalog.mjs`](scripts/update-catalog.mjs) |

### Catalog Builder Options (`scripts/update-catalog.mjs`)
`update-catalog.mjs` processes `DEFAULT_CATALOG`, resolves primary (`<slug>.png`/`.jpg`) and multi-angle product images (`-back`, `-camera`, `-side`, `-pen`, `-angle`, `-case` inside `public/products/`, falling back to DuckDuckGo/Wikipedia lookup if missing), formats INR prices/EMI estimates, and writes [`src/data/products.json`](src/data/products.json) and [`src/data/products.ts`](src/data/products.ts):

```bash
# Regenerate catalog files from DEFAULT_CATALOG and local assets
npm run update-catalog

# Force re-downloading images from the web
node scripts/update-catalog.mjs --force-images
```

> **Catalog Script Caveats:**
> - `--brand <Brand>` and `--category <Category>` filter `DEFAULT_CATALOG` before writing `src/data/products.json` and `src/data/products.ts`, so running with a filter flag overwrites the output files with only the matched subset.
> - Flagships with custom asset filenames edited directly in `src/data/products.ts` (such as `*-v2.png` assets) are not preserved if `npm run update-catalog` overwrites `products.ts` cleanly from `DEFAULT_CATALOG`.

*(Additional one-off asset maintenance scripts exist in the repository root such as `remove_bg.mjs` for icon transparency processing with `jimp` and `scripts/add-latest-models.mjs`.)*

---

## 🏪 Showroom & Business Details

- **Legal Entity:** `SR COMMUNICATION`
- **Leadership:** Sanjeev Kumar Jha (Founder & CEO) • Ajit Kumar Poddar (Co-Founder & Director)
- **Showroom Address:** Ug-1, S/14 Shalimar Garden Extension-2, Sahibabad, Ghaziabad, Uttar Pradesh 201005
- **GSTIN:** `09AKEPJ4696D1ZZ`
- **Helplines:** `+91 97174 59671` (Sales & Finance) • `+91 99581 43420` (Store Ops) • `0120 2630317` (Landline)
- **Email:** `srcommunication98@gmail.com`
- **Showroom Hours:** Open 7 Days a Week (10:00 AM – 9:00 PM / 9:30 PM)

---

*Built and maintained for **SR Communication**, Shalimar Garden, Ghaziabad.*

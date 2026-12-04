# Naija ORGANICS — Shopify Online Store 2.0 Prototype

> *"Where Nature Meets Nurture"* — India’s ECOCERT COSMOS Organic Certified Personal Care.

A responsive, mobile-first React, Vite, and Tailwind CSS storefront & Product Detail Page (PDP) prototype for **Naija ORGANICS**, architected so every component maps cleanly 1:1 to Shopify Online Store 2.0 Liquid sections, snippets, templates, and metafields.

---

## Features & Views

The prototype includes a seamless top view switcher allowing instant testing of both core Shopify templates:

1. **Product Detail Page (`templates/product.json`) — *Oudh & Green Tea Organic Body Wash* (Default View)**
   - **Mobile First-Fold Priority:** Swipeable 4:4.2 gallery carousel (`src/sections/PdpGallery.jsx`) with hero bottle, lather texture, botanical/INCI view, interactive ECOCERT COSMOS Organic breakdown card, and zoom lightbox.
   - **Conversion-Optimised Buy Box (`src/sections/PdpBuyBox.jsx`):** `4.8 ★` review anchor, pack selector (`200 ml Single`, `200 ml × 2 Duo`, `200 ml × 3 Value Pack`) that dynamically updates SKU, price, and gallery slide, plus full-width **Add to Cart** and **Buy It Now** actions.
   - **Mobile Sticky Add-to-Cart (`src/sections/MobileStickyAtc.jsx`):** Appears smoothly on `<1024px` screens once the main Buy Box scrolls out of view.
   - **Below-the-Fold Trust & Education:** Key botanicals strip & comparison vs. regular "natural" brands (`src/sections/PdpBotanicalComparison.jsx`), expandable `#details` accordions (`src/sections/PdpAccordions.jsx`), filterable Amazon + Store reviews (`src/sections/PdpReviews.jsx`), and complementary routine grid (`src/sections/PdpRelatedRoutine.jsx`).

2. **Storefront Homepage (`templates/index.json`)**
   - **Graffeine Tales Header Architecture (`src/sections/Header.jsx`):** Forest Green announcement bar, sticky Chalk Pastel header, desktop mega-dropdowns, predictive search bar, account modal, cart badge, and mobile slide-over navigation drawer.
   - **Editorial Hero, Trust Strip & Collections:** Botanical split hero (`src/sections/HeroBanner.jsx`), 4-pillar ECOCERT trust bar (`src/sections/TrustStrip.jsx`), and 4-category showcase (`src/sections/CollectionGrid.jsx`).
   - **Bestsellers Grid & Curated Combos:** Filterable/sortable 8-SKU catalog (`src/sections/BestsellersGrid.jsx`) and multi-product ritual bundles (`src/sections/RitualCombos.jsx`) following strict pricing rules (single SKUs show only `"Bestseller"` / `"COSMOS Organic"` tags without blanket sale badges; savings pills appear strictly on multi-pack combos).

3. **Global AJAX Cart Drawer, PDP Quick-View & Policy Pages**
   - **Slide-Out Cart Drawer (`src/sections/CartDrawer.jsx`):** Live `₹499` Free Shipping progress bar, quantity `+`/`-` controls, item removal, *Sandal Wood & Turmeric Handmade Soap (100 gm)* quick upsell, and checkout simulation.
   - **7 Policy & Info Pages (`src/components/InfoModals.jsx`):** Interactive modals for `About Us`, `Contact Us`, `FAQ`, `Shipping Policy`, `Refund & Return Policy`, `Privacy Policy`, `Terms & Conditions`, plus `ECOCERT COSMOS Standards`.

---

## Brand Design Tokens (`src/index.css`)

| Token | Hex | Usage |
|---|---|---|
| Forest Green | `#4a6d52` | Primary CTAs, Announcement Bar, Footer, Trust Accents |
| Rich Brown | `#8d7c68` | Secondary Highlights, Subheadings, Bundle Accents |
| Chalk Pastel | `#fbf9eb` | Primary Page Canvas & Sticky Header Background |
| Choco Beige | `#eae2da` | Subtle Borders, Editorial Surfaces, Card Dividers |
| Mint Green | `#e4ebdb` | Trust Strip, Highlight Cards, Active Filter Surfaces |
| Faint Orange | `#dbb489` | Rating Stars, Subtle Warm Accents |
| Deep Ink | `#1f2421` | High-Contrast Body & Heading Text on Light Surfaces |

- **Display / Editorial Serif:** `'Melion', 'Cormorant Garamond', Georgia, serif`
- **Body / UI Sans:** `'Poppins', -apple-system, BlinkMacSystemFont, sans-serif`

---

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Install & Run Locally
```bash
npm install
npm run dev
```

*(On Windows PowerShell if `npm.ps1` execution policy is restricted, run `npm.cmd install` and `npm.cmd run dev`.)*

### Production Build
```bash
npm run build
npm run preview
```

---

## Project Structure

```text
├── public/
│   └── images/                  # Botanical product & editorial photography
├── Resources/                   # Brand Guideline 2024 PDF & Frontend SOW PDF
├── src/
│   ├── components/
│   │   ├── BrandAssets.jsx      # Approved Naija ORGANICS wordmark & ECOCERT/trust SVGs
│   │   ├── InfoModals.jsx       # 7 policy pages, ECOCERT standards & account modal
│   │   └── ProductDetailModal.jsx # Quick-view PDP modal for secondary SKUs
│   ├── data/
│   │   ├── pdpData.js           # Oudh & Green Tea PDP variants, INCI, reviews & comparison
│   │   └── storeData.js         # Storefront catalog, bundles, navigation & policy copy
│   ├── sections/                # Modular components mapped 1:1 to Liquid sections
│   ├── App.jsx                  # Global state, view routing & AJAX cart orchestration
│   ├── index.css                # Tailwind v4 @theme brand tokens & base styles
│   └── main.jsx                 # React entry point
├── SHOPIFY_SECTION_MAP.md       # 1:1 mapping from React components to Shopify OS 2.0 files
├── index.html                   # Google Fonts & SEO metadata
├── package.json
└── vite.config.js
```

For the full component-to-Liquid conversion reference, see [SHOPIFY_SECTION_MAP.md](./SHOPIFY_SECTION_MAP.md).

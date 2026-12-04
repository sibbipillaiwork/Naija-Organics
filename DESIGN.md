# DESIGN.md — Naija ORGANICS Design System & UI Spec

Visual design tokens, typography, and component patterns derived from `Resources/Naija Organic Brand Guideline 2024.pdf` and storefront UX iterations.

---

## 1. Brand Identity & Wordmark
- **Brand Name:** `Naija ORGANICS` (*"Naija"* bold geometric sans; *"ORGANICS"* light uppercase tracked beneath to match width).
- **Tagline:** *"Where Nature Meets Nurture"*
- **Approved Logo Variants (`NaijaLogo` in [src/components/BrandAssets.jsx](src/components/BrandAssets.jsx)):**
  - `ink` (`#1f2421`) on `#fbf9eb` / `#e4ebdb` / `#ffffff`
  - `white` (`#ffffff`) on `#4a6d52` / `#8d7c68` / `#dbb489` / `#1f2421`
  - `forest` (`#4a6d52`) on `#fbf9eb`
  - `brown` (`#8d7c68`) on `#eae2da`

---

## 2. Color Palette (`src/index.css`)
| Token | CSS Variable | Hex | Role |
|---|---|---|---|
| Forest Green | `--color-forest` | `#4a6d52` | Primary CTAs, Announcement Bar, Footer, Active Highlights |
| Forest Dark | `--color-forest-dark` | `#3b5842` | Hover state for primary buttons |
| Rich Brown | `--color-brown` | `#8d7c68` | Eyebrows, secondary badges, subtle UI labels |
| Chalk Pastel | `--color-chalk` | `#fbf9eb` | Primary background canvas & sticky header |
| Choco Beige | `--color-beige` | `#eae2da` | Borders, hairline dividers, editorial split surfaces |
| Mint Green | `--color-mint` | `#e4ebdb` | Trust strip, selected pack state, icon medallions |
| Faint Orange | `--color-faint-orange` | `#dbb489` | Rating stars, shipping strip (`Free Shipping Above ₹499`), warm accents |
| Deep Ink | `--color-ink` | `#1f2421` | Primary body & heading text |
| Muted Ink | `--color-ink-muted` | `#525854` | Secondary body copy |

---

## 3. Typography
- **Display / Editorial Serif (`--font-serif`):** `'Melion', 'Cormorant Garamond', Georgia, serif`
  - Applied to `h1`, `h2`, `h3`, and `.font-editorial` for editorial titles, product names, and storytelling headlines.
- **Body / UI Sans (`--font-sans`):** `'Poppins', -apple-system, BlinkMacSystemFont, sans-serif`
  - Applied to navigation, prices, buttons, badges, pack tiles, forms, and body copy.

---

## 4. Layout & Component Architecture

### Header (Graffeine Tales Style)
- **Announcement Bar ([src/sections/AnnouncementBar.jsx](src/sections/AnnouncementBar.jsx)):** `36px` (`h-9`) `#4a6d52` bar with cycling `#fbf9eb` messages.
- **Main Sticky Header ([src/sections/Header.jsx](src/sections/Header.jsx)):**
  - Desktop: Left wordmark, center single-row links with animated bottom underline + hover mega-menu, right utility icons (Predictive Search, Account, Cart Drawer badge).
  - Mobile (`<768px`): Left hamburger slide-over drawer, centered wordmark, right Search + Cart icons.

### PDP Showcase (*Oudh & Green Tea Organic Body Wash*)
- **Above-the-Fold Split ([src/sections/ProductDetailPage.jsx](src/sections/ProductDetailPage.jsx)):**
  - Desktop (`>=1024px`): `lg:grid-cols-12` (`7` cols sticky [PdpGallery.jsx](src/sections/PdpGallery.jsx) / `5` cols [PdpBuyBox.jsx](src/sections/PdpBuyBox.jsx)).
  - Mobile: Swipeable `4:4.2` gallery with dot indicators, top-left ECOCERT pill, zoom lightbox, and ECOCERT certification slide.
- **Buy Box ([src/sections/PdpBuyBox.jsx](src/sections/PdpBuyBox.jsx)):**
  - Title + benefit subtitle + clickable `4.8 ★` (`138 Verified Reviews`) anchor to `#reviews`.
  - **Pack Selector:** Single-row `grid-cols-3` compact tiles (`200 ml` Single, `2 × 200 ml` Duo Pack, `3 × 200 ml` Best Value) with no floating discount pills.
  - **Quantity & Desktop CTAs:** Sleek capsule quantity stepper (`rounded-full` with circular `-`/`+` buttons, no subtotal text) + desktop side-by-side **Add to Cart** (`.btn-shimmer` filled `#4a6d52`) and **Buy It Now** (outlined `#4a6d52`).
  - **Active Offers ([src/sections/ActiveOffers.jsx](src/sections/ActiveOffers.jsx)):** Lean horizontal cards showing only discount title, concise description, and `Code: <CODE>` + copy-to-clipboard button.
- **Mobile Sticky Bottom Dock ([src/sections/MobileStickyAtc.jsx](src/sections/MobileStickyAtc.jsx)):**
  - Always pinned on `<1024px` viewports:
    - Top strip (`bg-[#dbb489]`): Left-aligned scalloped `%` icon + **`Free Shipping Above ₹499`** (mobile only).
    - Bottom row: Live price (`₹{lineTotal}`) + compact outlined **Add to Cart** + prominent filled **Buy It Now** (`.btn-shimmer`).
- **Below-the-Fold PDP Sections:**
  1. **Committed to You & Nature ([src/sections/PdpCommittedToNature.jsx](src/sections/PdpCommittedToNature.jsx)):** Single 6-column horizontal strip on desktop (`lg:grid-cols-6`), `2×3` stacked grid on mobile (`grid-cols-2`), circular Mint Green SVG icons + titles only.
  2. **Product Accordions ([src/sections/PdpAccordions.jsx](src/sections/PdpAccordions.jsx)):** Ordered 4 tabs (`Description`, `Key Benefits`, `Why Choose Naija`, `How to Use`).
  3. **Judge.me Compatible Reviews ([src/sections/PdpReviews.jsx](src/sections/PdpReviews.jsx)):** `#judgeme_product_reviews` / `.jdgm-rev-widg` 3-column summary + clickable star histogram, inline **Write a review** form, customer photo gallery, `Verified Only` filter, sort dropdown, helpful votes, and pagination—styled via `--jdgm-*` variables in [src/index.css](src/index.css).
  4. **Complete Your Daily Routine ([src/sections/PdpRelatedRoutine.jsx](src/sections/PdpRelatedRoutine.jsx)):** Fixed-height cards (`h-[344px]`/`h-[388px]`) in a horizontal swipe carousel on mobile/tablet (`auto-cols-[68%]`) and 4-column grid on desktop, with widened text-only **Add to Cart** buttons.

### Scrollbars & Animations
- `.drawer-scroll`: Slim custom scrollbars (`width: 4px; height: 3px`) in `#8d7c68` / `#eae2da` for horizontal carousels and drawers.
- `.btn-shimmer`: Smooth GPU-composited diagonal sheen (`cta-shimmer`, `3.2s` interval), disabled automatically under `prefers-reduced-motion: reduce`.

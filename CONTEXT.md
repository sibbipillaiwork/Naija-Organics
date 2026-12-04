# CONTEXT.md — Project Context & Current State

High-level business context, product scope, architectural decisions, and Shopify migration notes for the **Naija ORGANICS** frontend prototype.

---

## 1. Brand & Business Context
- **Brand:** Naija ORGANICS (*"Where Nature Meets Nurture"*) — *"Naija"* derives from Sanskrit meaning *"authentic"*.
- **Manufacturer & Marketer:** Prakruti Products Pvt. Ltd., Navagadde, Agsoor Village, Ankola-581314, Karnataka, India (`Mfg License: AUS-725`).
- **Customer Care:** `info@naijaorganics.in` | Toll-Free `1800-425-5191`.
- **Core Value Proposition:** Small-batch Indian personal care certified by **Ecocert Greenlife** under **ECOCERT COSMOS Organic** standards (`98%+` natural origin, `100%` vegan & cruelty-free, sulphate/paraben/silicone-free, cold-processed essential oils).
- **Reference Source Materials (`Resources/`):**
  - `Resources/Naija Organic Brand Guideline 2024.pdf` — Official logo lockups, colors, typography (`Melion` + `Poppins`), packaging labels, INCI lists, and circular attribute seals.
  - `Resources/Shopify Store – Frontend Development SOW.pdf` — Scope covering Homepage, Header/Nav, PLP, PDP, AJAX Cart Drawer, 7 policy/info pages, Search, and Responsive design.

---

## 2. Current Prototype Scope
[src/App.jsx](src/App.jsx) hosts both core Shopify templates behind a top prototype switcher bar (`activeView`):
1. **`pdp` (Default View):** Conversion-optimised, mobile-first PDP for **Oudh & Green Tea Organic Body Wash** (`templates/product.json`).
2. **`home`:** Full storefront homepage (`templates/index.json`) with Hero, Certification Trust Strip, Category Grid, filterable/sortable 8-SKU Bestsellers Grid, ECOCERT Editorial split, Curated Ritual Combos, and Verified Reviews Carousel.
3. **Shared Global Chrome:** Graffeine Tales header with predictive search, slide-out AJAX Cart Drawer (`₹499` free shipping progress bar, promo code validator for `NAIJA10` / `RITUAL150` / `PUREGIFT`, *Sandal Wood & Turmeric Handmade Soap* upsell), Quick-View PDP Modal for secondary SKUs, Customer Account Modal, and 7 Policy Modals (`About Us`, `Contact Us`, `FAQ`, `Shipping Policy`, `Refund & Return Policy`, `Privacy Policy`, `Terms & Conditions`).

---

## 3. Active Design & Feature Decisions (Current Snapshot)
- **PDP Buy Box ([src/sections/PdpBuyBox.jsx](src/sections/PdpBuyBox.jsx)):**
  - Clean title + benefit subtitle + `4.8 ★` reviews link (no top ECOCERT/SKU badge row, no "Synced Amazon" label).
  - Compact 3-column pack grid (`200 ml`, `2 × 200 ml`, `3 × 200 ml`) without floating savings pills.
  - Capsule quantity selector without subtotal text; desktop `Add to Cart` (shimmer, filled) + `Buy It Now` (outlined).
  - Lean horizontal `ActiveOffers` cards with only title, description, and `Code: <CODE>` copy button.
- **Mobile Sticky Dock ([src/sections/MobileStickyAtc.jsx](src/sections/MobileStickyAtc.jsx)):**
  - Always pinned on mobile (`<1024px`): left-aligned Faint Orange (`#dbb489`) **`Free Shipping Above ₹499`** strip (hidden on desktop), live price only, smaller outlined `Add to Cart`, and prominent filled `Buy It Now` (shimmer).
- **Below-the-Fold PDP Flow ([src/sections/ProductDetailPage.jsx](src/sections/ProductDetailPage.jsx)):**
  - `PdpCommittedToNature` (6-column desktop strip / 2-column mobile stack; icons + titles only, no sub-texts or extra header pill).
  - `PdpAccordions` (strictly 4 ordered tabs from `naijaorganics.in`: `Description`, `Key Benefits`, `Why Choose Naija`, `How to Use`).
  - `PdpReviews` (Judge.me `.jdgm-rev-widg` layout; Amazon tags/filters and Skin Profile pills removed).
  - `PdpRelatedRoutine` (`Complete Your Daily Routine` heading only; mobile/tablet horizontal carousel + desktop 4-col grid; fixed-height cards with wide text-only `Add to Cart` buttons).
  - *Note:* `src/sections/PdpBotanicalComparison.jsx` is retained in `src/sections/` but intentionally unmounted from `ProductDetailPage.jsx` for now.

---

## 4. Shopify Online Store 2.0 Porting Roadmap
When converting this prototype into a live Shopify Liquid theme:
1. Translate `src/sections/*.jsx` into `.liquid` sections/snippets with `{% schema %}` blocks (see [SHOPIFY_SECTION_MAP.md](SHOPIFY_SECTION_MAP.md)).
2. Replace string SKUs in [src/data/pdpData.js](src/data/pdpData.js) and [src/data/storeData.js](src/data/storeData.js) with numeric Shopify `variant.id` values, wire `/cart/add.js` & `/cart/change.js`, and sync `?variant=` URL query params.
3. Connect **Buy It Now** to `{{ form | payment_button }}` or `/cart/{{ variant.id }}:{{ qty }}` checkout permalinks.
4. Move PDP accordions and offer metadata into Shopify **Product Metafields** (`product.metafields.custom.*`) / Metaobjects, and mount Judge.me via an OS 2.0 **App Block** (`sections/apps.liquid`) styled by the `--jdgm-*` rules in [src/index.css](src/index.css).
5. Add Shopify `Product` / `Offer` / `AggregateRating` JSON-LD structured data in `main-product.liquid`.

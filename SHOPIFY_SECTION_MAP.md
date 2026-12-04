# Naija ORGANICS — Shopify Online Store 2.0 Architecture Map

This prototype is structured so every React component maps 1:1 to a modular Shopify Online Store 2.0 Liquid section, snippet, or template.

## Global Layout & Storefront Sections
| Prototype Component | Shopify OS 2.0 Target | Purpose & Schema Notes |
|---|---|---|
| `src/sections/AnnouncementBar.jsx` | `sections/announcement-bar.liquid` | Rotating trust & shipping strip (`#4a6d52` bg, `#fbf9eb` text) |
| `src/sections/Header.jsx` | `sections/header.liquid` | Sticky Graffeine Tales single-row header, mega-menu, predictive search, mobile drawer |
| `src/sections/HeroBanner.jsx` | `sections/hero-banner.liquid` | Split botanical editorial hero with `Melion` headline, primary CTA, and ECOCERT seal |
| `src/sections/TrustStrip.jsx` | `sections/trust-strip.liquid` | 4-col / 2x2 botanical icon certification bar on Mint Green (`#e4ebdb`) |
| `src/sections/CollectionGrid.jsx` | `sections/collection-list.liquid` | 4 category collection cards with hover zoom and collection filtering |
| `src/sections/BestsellersGrid.jsx` | `sections/featured-collection.liquid` | Collection filter/sort toolbar + 8 signature SKUs with variant pills & clean single pricing |
| `src/sections/EcocertEditorial.jsx` | `sections/image-with-text-ecocert.liquid` | Split editorial section explaining ECOCERT COSMOS Organic standards |
| `src/sections/RitualCombos.jsx` | `sections/ritual-combos.liquid` | Multi-product bundle cards displaying `"Save X% Combo"` badges & bundle savings |
| `src/sections/ActiveOffers.jsx` | `snippets/product-active-offers.liquid` | Lean horizontal Buy Box offer cards with discount title, description & copy-to-clipboard code |
| `src/sections/ReviewsCarousel.jsx` | `sections/testimonials.liquid` | Verified Amazon Buyer & Verified Buyer review cards with concern tags |
| `src/sections/CartDrawer.jsx` | `sections/cart-drawer.liquid` | Slide-out AJAX cart drawer with live ₹499 free shipping progress bar & soap upsell |
| `src/sections/Footer.jsx` | `sections/footer.liquid` | Forest Green footer with newsletter, all 7 policies, customer care, and payment badges |

## Product Detail Page (PDP) Sections (`templates/product.json`)
| Prototype Component | Shopify OS 2.0 Target | Purpose & Metafield Notes |
|---|---|---|
| `src/sections/ProductDetailPage.jsx` | `templates/product.json` | Orchestrates desktop 55/45 split, mobile first-fold priority, and sticky ATC observer |
| `src/sections/PdpGallery.jsx` | `snippets/product-media-gallery.liquid` | Swipeable mobile carousel + desktop thumbnails, zoom lightbox, and ECOCERT card slide |
| `src/sections/PdpBuyBox.jsx` | `sections/main-product.liquid` | Title, benefit line, `#reviews` anchor, pack selector (`Single` / `Duo` / `Value Pack`), Add to Cart & Buy It Now |
| `src/sections/MobileStickyAtc.jsx` | `snippets/sticky-add-to-cart.liquid` | Smooth mobile bottom bar triggered once Buy Box scrolls out of viewport |
| `src/sections/PdpBotanicalComparison.jsx` | `sections/product-botanicals.liquid` & `sections/product-comparison.liquid` | Active botanical cards + ECOCERT COSMOS vs. Regular "Natural" Brands table |
| `src/sections/PdpCommittedToNature.jsx` | `sections/product-commitments.liquid` | "Committed to You & Nature" 6 circular brand-guideline SVG attribute seals (stacked on mobile) |
| `src/sections/PdpAccordions.jsx` | `sections/product-accordions.liquid` | Ordered metafield tabs: Description, Key Benefits, Why Choose Naija, and How to Use |
| `src/sections/PdpReviews.jsx` | `sections/apps.liquid` (Judge.me `#judgeme_product_reviews`) | Judge.me-compatible widget layout & `.jdgm-*` CSS variables: 3-col histogram header, Write a review form, photo gallery, sort dropdown, helpful votes & pagination |
| `src/sections/PdpRelatedRoutine.jsx` | `sections/related-products.liquid` | Complete Your Daily Routine complementary SKUs without blanket sale badges |
| `src/data/pdpData.js` | `product.metafields.naija.*` | Product metafields, variants, INCI list, comparison matrix, and Amazon/Store reviews |

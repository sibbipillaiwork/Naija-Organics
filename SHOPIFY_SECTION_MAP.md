# Naija ORGANICS — Shopify Online Store 2.0 Architecture Map

This prototype is structured so every React component maps 1:1 to a modular Shopify Online Store 2.0 Liquid section, snippet, or template.

## Homepage Sections (`templates/index.json`)
| Order | Prototype Component | Shopify OS 2.0 Target | Purpose & Schema Notes |
|---|---|---|---|
| Top | `src/sections/AnnouncementBar.jsx` | `sections/announcement-bar.liquid` | Slim `#4a6d52` trust ticker cycling 3 messages; tucks away on scroll |
| Header | `src/sections/Header.jsx` | `sections/header.liquid` | Desktop Floating Botanical Pill + Mega-Shelf; Mobile 56px bar + 90vw Thumb-Zone Drawer |
| 1 | `src/sections/HeroBanner.jsx` | `sections/hero-slider.liquid` | Full-bleed 3-slide hero (`4:5` mobile / `16:7` desktop), auto-scroll with pause on hover/swipe |
| 2 | `src/sections/CollectionGrid.jsx` | `sections/collection-list.liquid` | 6 category cards (2x3 mobile / 6-across desktop) + full-width `View all products →` bar |
| 3 | `src/sections/HomeShowcaseGrids.jsx` (`NewLaunchesSection`) | `sections/featured-collection.liquid` | 4 New Launches cards (4-col desktop / 2-col mobile), single-SKU pricing |
| 4 | `src/sections/HomeShowcaseGrids.jsx` (`BestsellersSection`) | `sections/featured-collection.liquid` | 4 Bestsellers cards (4-col desktop / 2-col mobile), single-SKU pricing |
| 5 | `src/sections/ShopByConcerns.jsx` | `sections/shop-by-concerns.liquid` | Mint Green (`#e4ebdb`) interactive concern pills + routine note + matching SKU grid |
| 6 | `src/sections/EcocertEditorial.jsx` | `sections/image-with-text-ecocert.liquid` | 2-col ECOCERT COSMOS-Organic editorial split with certification seal |
| 7 | `src/sections/VisibleResultsSlider.jsx` | `sections/before-after-results.liquid` | Milestone tabs (`7/14/28 Days`) + draggable split slider + floating SKU quick-add card |
| 8 | `src/sections/ShopByIngredients.jsx` | `sections/shop-by-ingredients.liquid` | 6 interactive botanical cards dynamically filtering matching products |
| 9 | `src/sections/RitualCombos.jsx` | `sections/kits-spotlight-carousel.liquid` | Center-stage 3-kit spotlight carousel with flanking previews & `#dbb489` savings pills |
| 10 | `src/sections/JournalSection.jsx` | `sections/featured-blog.liquid` | 3-col editorial blog grid / mobile swipe row + article reader modal |
| 11 | `src/sections/Footer.jsx` | `sections/footer.liquid` | Compact `#e4ebdb` Mint Green footer (Information + Important Links, logo, socials, copyright) |
| Global | `src/sections/CartDrawer.jsx` | `sections/cart-drawer.liquid` | Slide-out AJAX cart drawer with ₹499 free-shipping progress bar & discount codes |

## Product Detail Page (`templates/product.json`)
| Prototype Component | Shopify OS 2.0 Target | Purpose & Metafield Notes |
|---|---|---|
| `src/sections/ProductDetailPage.jsx` | `templates/product.json` | Desktop 55/45 split + mobile sticky bar orchestration |
| `src/sections/PdpGallery.jsx` | `snippets/product-media-gallery.liquid` | Swipeable mobile carousel + desktop thumbnails, zoom lightbox, and ECOCERT card slide |
| `src/sections/PdpBuyBox.jsx` | `sections/main-product.liquid` | Title, `#reviews` anchor, 3-col pack tiles, capsule quantity stepper, shimmer CTAs |
| `src/sections/ActiveOffers.jsx` | `snippets/product-active-offers.liquid` | Lean horizontal Buy Box offer cards with discount title, description & copy-to-clipboard code |
| `src/sections/MobileStickyAtc.jsx` | `snippets/sticky-add-to-cart.liquid` | Sticky mobile bottom dock with `#dbb489` Free Shipping pill, price, outlined Add to Cart & filled Buy It Now |
| `src/sections/PdpCommittedToNature.jsx` | `sections/product-commitments.liquid` | 6-col desktop strip / 2-col mobile stack of Mint Green botanical icons |
| `src/sections/PdpAccordions.jsx` | `sections/product-accordions.liquid` | Ordered metafield tabs: Description, Key Benefits, Why Choose Naija, How to Use |
| `src/sections/PdpReviews.jsx` | `sections/apps.liquid` (Judge.me `#judgeme_product_reviews`) | Judge.me-compatible `.jdgm-rev-widg` layout & CSS tokens |
| `src/sections/PdpRelatedRoutine.jsx` | `sections/related-products.liquid` | Fixed-height routine cards (mobile horizontal carousel + desktop 4-col grid) |

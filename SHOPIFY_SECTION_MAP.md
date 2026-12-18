# Naija ORGANICS — Shopify Online Store 2.0 Architecture Map

This prototype is structured so every React component maps 1:1 to a modular Shopify Online Store 2.0 Liquid section, snippet, or template.

## Homepage Sections (`templates/index.json`)
| Order | Prototype Component | Shopify OS 2.0 Target | Purpose & Schema Notes |
|---|---|---|---|
| Top | `src/sections/AnnouncementBar.jsx` | `sections/announcement-bar.liquid` | Slim `#4a6d52` trust ticker cycling 3 messages; tucks away on scroll |
| Header | `src/sections/Header.jsx` + `src/sections/MobileNavMenu.jsx` | `sections/header.liquid` + `snippets/mobile-nav-drawer.liquid` | Two-row white desktop header (Logo + Wide Search Bar + Login/Track/Cart utilities + Centered Category Nav + Mega-Shelf); Mobile 56px sticky bar + dedicated full-height slide-over drawer with live search, visual category tiles & expandable SKU menus |
| 1 | `src/sections/HeroBanner.jsx` | `sections/hero-slider.liquid` | Responsive pure-image Hero Banner with separate `desktop_image` & `mobile_image` `image_picker` + `redirect_url` block schema + interactive `HeroBannerSettingsModal` upload tester |
| 2 | `src/sections/CollectionGrid.jsx` | `sections/collection-list.liquid` | 6 category cards (mobile horizontal carousel / 6-across desktop) + full-width `View all products →` bar |
| 3 | `src/sections/HomeShowcaseGrids.jsx` (`BestsellersSection`) | `sections/featured-collection.liquid` | 4 Bestsellers cards (mobile horizontal carousel / 4-col desktop), single-SKU pricing |
| 4 | `src/sections/ShopByConcerns.jsx` | `sections/shop-by-concerns.liquid` | Mint Green (`#e4ebdb`) interactive concern pills + matching SKU grid (mobile horizontal carousel / 4-col desktop) |
| 5 | `src/sections/VisibleResultsSlider.jsx` | `sections/before-after-results.liquid` | Draggable before/after split slider + floating SKU quick-add card |
| 6 | `src/sections/EcocertEditorial.jsx` | `sections/image-with-text-ecocert.liquid` | 2-col ECOCERT COSMOS-Organic editorial split with certification seal |
| 7 | `src/sections/TestimonialsSection.jsx` | `sections/testimonials.liquid` | "Trusted Across Every Routine" 3-col desktop grid / mobile auto-scroll carousel without pagination dots & verified SKU pills |
| 8 | `src/sections/VideoCommerceSection.jsx` | `sections/video-reels.liquid` | "In Real Routines" 9:16 influencer reels shelf + interactive vertical video preview modal with Add to Cart CTA |
| 9 | `src/sections/BrandStorySection.jsx` | `sections/brand-story.liquid` | "Where Nature Meets Nurture" 2-col sticky botanical split + scroll-highlighted Karnataka craft chapters |
| Footer | `src/sections/Footer.jsx` | `sections/footer.liquid` | "The Apothecary Sign-Off" `#4a6d52` Forest Green footer with botanical flank line-art engravings, `#fbf9eb` upward arch, watermark, Small-Batch signup, 3-col configurable `link_list` menus (`Important Links`, `Information`, `Support`), `NaijaLogo` strip & social pills |
| Pages | `src/sections/StorefrontLandingPage.jsx` | `templates/page.*.json` | Full landing pages for `About Us`, `Blogs (The Botanical Journal)`, `Contact Us`, `Return & Refund Policy`, `Shipping & Delivery Policy`, `Privacy Policy`, `Terms & Conditions`, and `FAQ` Help Center (`Track Your Order` remains in `PolicyModal`) |
| Global | `src/sections/CartDrawer.jsx` | `sections/cart-drawer.liquid` | Slide-out AJAX cart drawer with ₹499 free-shipping progress bar & discount codes |

## Product Detail Page (`templates/product.json`)
| Block | Prototype Component | Shopify OS 2.0 Target | Purpose & Metafield Notes |
|---|---|---|---|
| 1 | `src/sections/ProductDetailPage.jsx` | `templates/product.json` | 55/45 desktop split + dynamic SKU switching across all 9 catalog products |
| 1a | `src/sections/PdpGallery.jsx` | `snippets/product-media-gallery.liquid` | 1:1 square botanical frame, ECOCERT corner mark, thumbnail strip, swipe & zoom lightbox |
| 1b | `src/sections/PdpBuyBox.jsx` + `src/sections/MobileStickyAtc.jsx` | `sections/main-product.liquid` + `snippets/sticky-add-to-cart.liquid` | `'Melion'` title, 4.8★ verified review anchor, `₹575` price, 3-col pack size tiles, Add to Cart / Buy It Now card, `ActiveOffers` strip & scroll-triggered mobile sticky bottom bar |
| 2 | `src/sections/PdpWhySkinLoves.jsx` | `sections/product-visual-benefits.liquid` | "Why Skin Loves This" clean rounded-image + editorial benefit copy cards (`4-col` desktop grid / horizontal peeking snap carousel on mobile/tablet) |
| 3 | `src/sections/PdpCommittedToNature.jsx` | `sections/product-commitments.liquid` | Lean `#4a6d52` Forest Green band with centered `Committed to You & Nature` heading, stacked `2x2` mobile / `4-col` desktop layout, and enlarged icons (`Cruelty Free`, `Vegan`, `Sulphate Free`, `100% Natural Extracts`) |
| 4 | `src/sections/PdpRitualDetails.jsx` | `sections/product-how-its-made.liquid` | "How It’s Made" pure-image center-stage botanical carousel (supports up to 5 ingredient images, rounded rectangular frames, flanking peeks, swipe & arrows, zero overlay text or dots) |
| 4b | `src/sections/PdpCraftVideo.jsx` | `sections/product-craft-video.liquid` | "Crafted in Small Batches" MP4 craft film section with only a Play/Pause button and `hide_controls` section setting |
| 4c | `src/sections/PdpAccordions.jsx` | `sections/product-accordions.liquid` | Product Guide accordions: `Description`, `Key Benefits`, `Why Choose Naija`, `How to Use`, `Ingredients` |
| 5 | `src/sections/PdpRelatedRoutine.jsx` | `sections/related-products.liquid` | "Complete Your Ritual" 4-card cross-sell using `HomeProductCard` (`4-col` desktop / horizontal scrollable carousel on mobile, zero single-SKU sale badges) |

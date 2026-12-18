import React, { useState } from 'react';
import AnnouncementBar from './sections/AnnouncementBar';
import Header from './sections/Header';
import HeroBanner, { HeroBannerSettingsModal } from './sections/HeroBanner';
import CollectionGrid from './sections/CollectionGrid';
import { BestsellersSection } from './sections/HomeShowcaseGrids';
import ShopByConcerns from './sections/ShopByConcerns';
import EcocertEditorial from './sections/EcocertEditorial';
import VisibleResultsSlider from './sections/VisibleResultsSlider';
import TestimonialsSection from './sections/TestimonialsSection';
import VideoCommerceSection from './sections/VideoCommerceSection';
import BrandStorySection from './sections/BrandStorySection';
import ProductDetailPage from './sections/ProductDetailPage';
import StorefrontLandingPage from './sections/StorefrontLandingPage';
import {
  CraftVideoSettingsModal,
  PDP_CRAFT_VIDEO_SECTION_SETTINGS,
} from './sections/PdpCraftVideo';
import CartDrawer from './sections/CartDrawer';
import Footer from './sections/Footer';
import AllCatalogModal from './components/AllCatalogModal';
import { AccountModal, PolicyModal } from './components/InfoModals';
import {
  CONCERNS,
  HERO_SLIDES,
  PRODUCTS,
  UPSELL_PRODUCT,
} from './data/storeData';

const LANDING_PAGE_TITLES = {
  'about-us': 'About Us',
  blogs: 'The Botanical Journal',
  'contact-us': 'Contact Us',
  'refund-policy': 'Return & Refund Policy',
  'shipping-policy': 'Shipping & Delivery Policy',
  'privacy-policy': 'Privacy Policy',
  'terms-conditions': 'Terms & Conditions',
  faq: 'Frequently Asked Questions',
};

/**
 * Shopify OS 2.0 Mapping: layout/theme.liquid + templates/product.json + templates/index.json + templates/page.*.json
 * Loads the high-converting mobile-first PDP for "Oudh & Green Tea Body Cleanser (200 ml) — ₹449"
 * by default, with full switching across all 9 catalog SKUs, Storefront Homepage, and Landing Pages.
 */
export default function App() {
  const [activeView, setActiveView] = useState('pdp'); // 'pdp' | 'home' | 'page'
  const [activeLandingPageId, setActiveLandingPageId] = useState(null);
  const [selectedPdpProduct, setSelectedPdpProduct] = useState(
    PRODUCTS.find((p) => p.id === 'oudh-green-tea-body-cleanser') || PRODUCTS[2]
  );

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [selectedConcernId, setSelectedConcernId] = useState(CONCERNS[0].id);
  const [allCatalogOpen, setAllCatalogOpen] = useState(false);

  const [heroSlides, setHeroSlides] = useState(HERO_SLIDES);
  const [heroSettingsOpen, setHeroSettingsOpen] = useState(false);

  const [craftVideoSettings, setCraftVideoSettings] = useState(
    PDP_CRAFT_VIDEO_SECTION_SETTINGS
  );
  const [craftVideoSettingsOpen, setCraftVideoSettingsOpen] = useState(false);

  const [activePolicyId, setActivePolicyId] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);

  const handleUpdateHeroSlide = (slideId, patch) => {
    setHeroSlides((prev) =>
      prev.map((slide) => (slide.id === slideId ? { ...slide, ...patch } : slide))
    );
  };

  const upsertCartItem = (newItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.sku === newItem.sku);
      if (existing) {
        return prev.map((item) =>
          item.sku === newItem.sku
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      return [...prev, newItem];
    });
    setCartOpen(true);
  };

  const handleAddToCart = (product, variant, quantity = 1) => {
    const resolvedVariant = variant || {
      sku: product.sku,
      label: product.volume,
      price: product.price,
    };
    upsertCartItem({
      sku: resolvedVariant.sku,
      productId: product.id,
      title: product.title,
      variantLabel: resolvedVariant.label,
      price: resolvedVariant.price,
      image: product.image,
      quantity,
    });
  };

  const handleAddUpsell = () => {
    upsertCartItem({
      sku: UPSELL_PRODUCT.sku,
      productId: UPSELL_PRODUCT.productId,
      title: UPSELL_PRODUCT.title,
      variantLabel: UPSELL_PRODUCT.variantLabel,
      price: UPSELL_PRODUCT.price,
      image: UPSELL_PRODUCT.image,
      quantity: 1,
    });
  };

  const handleUpdateQty = (sku, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.sku !== sku));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (sku) => {
    setCartItems((prev) => prev.filter((item) => item.sku !== sku));
  };

  const navigateToHome = (anchor = '#top') => {
    setActiveLandingPageId(null);
    setActiveView('home');
    setTimeout(() => {
      if (anchor === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleOpenProduct = (product) => {
    setActiveLandingPageId(null);
    setSelectedPdpProduct(product);
    setActiveView('pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPageOrModal = (id) => {
    if (LANDING_PAGE_TITLES[id]) {
      setActivePolicyId(null);
      setActiveLandingPageId(id);
      setActiveView('page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActivePolicyId(id);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9eb] text-[#1f2421] overflow-x-clip">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Header (Desktop Floating Botanical Pill + Mobile Thumb-Zone Drawer) */}
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenProduct={handleOpenProduct}
        onOpenPolicy={handleOpenPageOrModal}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectConcern={(id) => setSelectedConcernId(id)}
        onGoHome={(anchor = '#top') => navigateToHome(anchor)}
      />

      {/* Subtle Template Switcher */}
      <div className="bg-[#eae2da]/50 border-b border-[#eae2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px]">
          <span className="text-[#525854] truncate">
            Naija ORGANICS •{' '}
            <strong className="text-[#1f2421]">
              {activeView === 'pdp'
                ? selectedPdpProduct.title
                : activeView === 'page'
                ? LANDING_PAGE_TITLES[activeLandingPageId] || 'Information Page'
                : 'Storefront Home'}
            </strong>
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {activeView === 'pdp' && (
              <button
                type="button"
                onClick={() => setCraftVideoSettingsOpen(true)}
                className="px-2.5 py-0.5 rounded-full font-medium bg-white border border-[#8d7c68]/30 text-[#4a6d52] hover:bg-[#e4ebdb] transition-colors cursor-pointer"
              >
                Craft Video
              </button>
            )}
            {activeView === 'home' && (
              <button
                type="button"
                onClick={() => setHeroSettingsOpen(true)}
                className="px-2.5 py-0.5 rounded-full font-medium bg-white border border-[#8d7c68]/30 text-[#4a6d52] hover:bg-[#e4ebdb] transition-colors cursor-pointer"
              >
                Hero Settings
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveLandingPageId(null);
                setActiveView('pdp');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-2.5 py-0.5 rounded-full font-medium transition-colors cursor-pointer ${
                activeView === 'pdp'
                  ? 'bg-[#4a6d52] text-[#fbf9eb]'
                  : 'text-[#1f2421] hover:bg-[#eae2da]'
              }`}
            >
              Product PDP
            </button>
            <button
              type="button"
              onClick={() => navigateToHome('#top')}
              className={`px-2.5 py-0.5 rounded-full font-medium transition-colors cursor-pointer ${
                activeView === 'home'
                  ? 'bg-[#4a6d52] text-[#fbf9eb]'
                  : 'text-[#1f2421] hover:bg-[#eae2da]'
              }`}
            >
              Storefront Home
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {activeView === 'pdp' ? (
          <ProductDetailPage
            catalogProduct={selectedPdpProduct}
            craftVideoSettings={craftVideoSettings}
            onAddPdpVariant={handleAddToCart}
            onBuyNowVariant={handleAddToCart}
            onAddRelatedToCart={handleAddToCart}
            onOpenRelatedProduct={handleOpenProduct}
          />
        ) : activeView === 'page' ? (
          <StorefrontLandingPage
            pageId={activeLandingPageId}
            onSelectPage={(id) => handleOpenPageOrModal(id)}
            onOpenModal={(id) => setActivePolicyId(id)}
            onBackToStore={() => navigateToHome('#top')}
            onExploreBestsellers={() => navigateToHome('#bestsellers')}
          />
        ) : (
          <>
            <HeroBanner slides={heroSlides} />
            <CollectionGrid onViewAllProducts={() => setAllCatalogOpen(true)} />
            <BestsellersSection
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />
            <ShopByConcerns
              selectedConcernId={selectedConcernId}
              onSelectConcern={(id) => setSelectedConcernId(id)}
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />
            <VisibleResultsSlider
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />
            <EcocertEditorial
              onExploreStandards={() => setActivePolicyId('ecocert-standards')}
            />
            <TestimonialsSection onOpenProduct={handleOpenProduct} />
            <VideoCommerceSection
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />
            <BrandStorySection
              onExploreStory={() => handleOpenPageOrModal('about-us')}
            />
          </>
        )}
      </main>

      {/* Compact Mint Green Footer */}
      <Footer
        onOpenPolicy={handleOpenPageOrModal}
        onJumpToAnchor={(anchor) => navigateToHome(anchor)}
        hasMobileStickyBar={activeView === 'pdp'}
      />

      {/* Slide-Out Interactive Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddUpsell={handleAddUpsell}
        onClearCart={() => setCartItems([])}
      />

      {/* All Products Modal ("View all products →") */}
      <AllCatalogModal
        isOpen={allCatalogOpen}
        onClose={() => setAllCatalogOpen(false)}
        onAddToCart={handleAddToCart}
        onOpenProduct={handleOpenProduct}
      />

      {/* Policy & ECOCERT Standards Modal */}
      <PolicyModal
        key={activePolicyId || 'none'}
        policyId={activePolicyId}
        onClose={() => setActivePolicyId(null)}
      />

      {/* Customer Account Modal */}
      <AccountModal
        key={accountOpen ? 'open' : 'closed'}
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
      />

      {/* Hero Banner Image & Redirect Settings Modal */}
      <HeroBannerSettingsModal
        isOpen={heroSettingsOpen}
        onClose={() => setHeroSettingsOpen(false)}
        slides={heroSlides}
        onUpdateSlide={handleUpdateHeroSlide}
      />

      {/* Craft Process Video (MP4 + Hide Controls) Settings Modal */}
      <CraftVideoSettingsModal
        isOpen={craftVideoSettingsOpen}
        onClose={() => setCraftVideoSettingsOpen(false)}
        settings={craftVideoSettings}
        onUpdateSettings={(patch) =>
          setCraftVideoSettings((prev) => ({ ...prev, ...patch }))
        }
      />
    </div>
  );
}

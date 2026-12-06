import React, { useState } from 'react';
import AnnouncementBar from './sections/AnnouncementBar';
import Header from './sections/Header';
import HeroBanner from './sections/HeroBanner';
import CollectionGrid from './sections/CollectionGrid';
import { NewLaunchesSection, BestsellersSection } from './sections/HomeShowcaseGrids';
import ShopByConcerns from './sections/ShopByConcerns';
import EcocertEditorial from './sections/EcocertEditorial';
import VisibleResultsSlider from './sections/VisibleResultsSlider';
import ShopByIngredients from './sections/ShopByIngredients';
import RitualCombos from './sections/RitualCombos';
import JournalSection from './sections/JournalSection';
import ProductDetailPage from './sections/ProductDetailPage';
import CartDrawer from './sections/CartDrawer';
import Footer from './sections/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import AllCatalogModal from './components/AllCatalogModal';
import { AccountModal, PolicyModal } from './components/InfoModals';
import { CONCERNS, INGREDIENTS_SHOWCASE, UPSELL_PRODUCT } from './data/storeData';
import { OUDH_PDP_PRODUCT } from './data/pdpData';

/**
 * Shopify OS 2.0 Mapping: layout/theme.liquid + templates/index.json + templates/product.json
 * Renders the 11-section Naija ORGANICS homepage by default, with seamless switching
 * to the Oudh & Green Tea Organic Body Wash PDP.
 */
export default function App() {
  const [activeView, setActiveView] = useState('home'); // 'home' | 'pdp'
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [selectedConcernId, setSelectedConcernId] = useState(CONCERNS[0].id);
  const [selectedIngredientId, setSelectedIngredientId] = useState(INGREDIENTS_SHOWCASE[0].id);
  const [allCatalogOpen, setAllCatalogOpen] = useState(false);

  const [activeProduct, setActiveProduct] = useState(null);
  const [activePolicyId, setActivePolicyId] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);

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

  const handleAddPdpVariant = (variant, quantity = 1) => {
    upsertCartItem({
      sku: variant.sku,
      productId: OUDH_PDP_PRODUCT.id,
      title: OUDH_PDP_PRODUCT.title,
      variantLabel: variant.label,
      price: variant.price,
      image: OUDH_PDP_PRODUCT.image,
      quantity,
    });
  };

  const handleAddComboToCart = (combo) => {
    upsertCartItem({
      sku: combo.sku,
      productId: combo.id,
      title: combo.title,
      variantLabel: combo.savingsBadge,
      price: combo.price,
      image: combo.image,
      quantity: 1,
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
    if (product.id === OUDH_PDP_PRODUCT.id) {
      setActiveView('pdp');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveProduct(product);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9eb] text-[#1f2421] overflow-x-hidden">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Header (Desktop Floating Botanical Pill + Mobile Thumb-Zone Drawer) */}
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenProduct={handleOpenProduct}
        onOpenPolicy={(id) => setActivePolicyId(id)}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectConcern={(id) => setSelectedConcernId(id)}
        onSelectIngredient={(id) => setSelectedIngredientId(id)}
        onGoHome={(anchor = '#top') => navigateToHome(anchor)}
      />

      {/* Subtle Template Switcher */}
      <div className="bg-[#eae2da]/50 border-b border-[#eae2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px]">
          <span className="text-[#525854] truncate">
            Shopify OS 2.0 •{' '}
            <strong className="text-[#1f2421]">
              {activeView === 'home' ? 'Storefront Home' : 'Oudh Body Wash PDP'}
            </strong>
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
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
            <button
              type="button"
              onClick={() => {
                setActiveView('pdp');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-2.5 py-0.5 rounded-full font-medium transition-colors cursor-pointer ${
                activeView === 'pdp'
                  ? 'bg-[#4a6d52] text-[#fbf9eb]'
                  : 'text-[#1f2421] hover:bg-[#eae2da]'
              }`}
            >
              Oudh Body Wash PDP
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {activeView === 'home' ? (
          <>
            {/* Section 1: Hero Banner Slider */}
            <HeroBanner />

            {/* Section 2: Shop By Categories */}
            <CollectionGrid
              onViewAllProducts={() => setAllCatalogOpen(true)}
            />

            {/* Section 3: New Launches */}
            <NewLaunchesSection
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />

            {/* Section 4: Bestsellers */}
            <BestsellersSection
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />

            {/* Section 5: Shop By Concerns */}
            <ShopByConcerns
              selectedConcernId={selectedConcernId}
              onSelectConcern={(id) => setSelectedConcernId(id)}
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />

            {/* Section 6: ECOCERT COSMOS-Organic Certified */}
            <EcocertEditorial
              onExploreStandards={() => setActivePolicyId('ecocert-standards')}
            />

            {/* Section 7: Before & After Results Slider */}
            <VisibleResultsSlider
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />

            {/* Section 8: Shop By Ingredients */}
            <ShopByIngredients
              selectedIngredientId={selectedIngredientId}
              onSelectIngredient={(id) => setSelectedIngredientId(id)}
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />

            {/* Section 9: Kits & Combos (Center-Stage Spotlight Carousel) */}
            <RitualCombos onAddComboToCart={handleAddComboToCart} />

            {/* Section 10: From Our Journal */}
            <JournalSection />
          </>
        ) : (
          <ProductDetailPage
            onAddPdpVariant={handleAddPdpVariant}
            onBuyNowVariant={handleAddPdpVariant}
            onAddRelatedToCart={handleAddToCart}
            onOpenRelatedProduct={handleOpenProduct}
            cartSubtotal={cartSubtotal}
          />
        )}
      </main>

      {/* Section 11: Compact Mint Green Footer */}
      <Footer
        onOpenPolicy={(id) => setActivePolicyId(id)}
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

      {/* Quick-View / PDP Modal for Secondary SKUs */}
      <ProductDetailModal
        key={activeProduct?.id || 'none'}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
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
    </div>
  );
}

import React, { useState } from 'react';
import AnnouncementBar from './sections/AnnouncementBar';
import Header from './sections/Header';
import HeroBanner from './sections/HeroBanner';
import TrustStrip from './sections/TrustStrip';
import CollectionGrid from './sections/CollectionGrid';
import BestsellersGrid from './sections/BestsellersGrid';
import EcocertEditorial from './sections/EcocertEditorial';
import RitualCombos from './sections/RitualCombos';
import ReviewsCarousel from './sections/ReviewsCarousel';
import ProductDetailPage from './sections/ProductDetailPage';
import CartDrawer from './sections/CartDrawer';
import Footer from './sections/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import { AccountModal, PolicyModal } from './components/InfoModals';
import { UPSELL_PRODUCT } from './data/storeData';
import { OUDH_PDP_PRODUCT } from './data/pdpData';

/**
 * Shopify OS 2.0 Mapping: layout/theme.liquid + templates/product.json + templates/index.json
 * Defaults to the conversion-optimised "Oudh & Green Tea Organic Body Wash" PDP,
 * with seamless navigation to the Storefront Home and collection views.
 */
export default function App() {
  const [activeView, setActiveView] = useState('pdp'); // 'pdp' | 'home'
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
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
    upsertCartItem({
      sku: variant.sku,
      productId: product.id,
      title: product.title,
      variantLabel: variant.label,
      price: variant.price,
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

  const navigateToHome = (category = 'all', anchor = '#top') => {
    setSelectedCategory(category);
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

  const handleShopOrganic = () => {
    setSelectedCategory('all');
    const el = document.querySelector('#bestsellers');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9eb] text-[#1f2421]">
      {/* Section 1: Announcement Bar */}
      <AnnouncementBar />

      {/* Section 2: Sticky Header (Graffeine Tales Style) */}
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={(cat) => navigateToHome(cat, '#bestsellers')}
        onOpenProduct={handleOpenProduct}
        onOpenPolicy={(id) => setActivePolicyId(id)}
        onOpenAccount={() => setAccountOpen(true)}
        onGoHome={(anchor = '#top') => navigateToHome('all', anchor)}
        onOpenEcocert={() => setActivePolicyId('ecocert-standards')}
      />

      {/* Subtle Storefront View Switcher Strip for Prototype Exploration */}
      <div className="bg-[#eae2da]/55 border-b border-[#eae2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px]">
          <span className="text-[#525854] truncate">
            Shopify OS 2.0 Prototype •{' '}
            <strong className="text-[#1f2421]">
              {activeView === 'pdp' ? 'Product Detail Page (PDP)' : 'Storefront Home'}
            </strong>
          </span>
          <div className="flex items-center gap-2 shrink-0">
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
            <button
              type="button"
              onClick={() => navigateToHome('all', '#top')}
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
            onAddPdpVariant={handleAddPdpVariant}
            onBuyNowVariant={handleAddPdpVariant}
            onAddRelatedToCart={handleAddToCart}
            onOpenRelatedProduct={handleOpenProduct}
            cartSubtotal={cartSubtotal}
          />
        ) : (
          <>
            {/* Section 3: Botanical Editorial Hero */}
            <HeroBanner onShopOrganic={handleShopOrganic} />

            {/* Section 4: ECOCERT Certification & Trust Strip */}
            <TrustStrip />

            {/* Section 5: Shop by Category */}
            <CollectionGrid onSelectCategory={(cat) => setSelectedCategory(cat)} />

            {/* Section 6: Bestsellers Product Grid */}
            <BestsellersGrid
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onAddToCart={handleAddToCart}
              onOpenProduct={handleOpenProduct}
            />

            {/* Section 7: The ECOCERT COSMOS Difference */}
            <EcocertEditorial onExploreStandards={() => setActivePolicyId('ecocert-standards')} />

            {/* Section 8: Curated Rituals & Combos */}
            <RitualCombos onAddComboToCart={handleAddComboToCart} />

            {/* Section 9: Amazon & Verified Customer Reviews Carousel */}
            <ReviewsCarousel />
          </>
        )}
      </main>

      {/* Structured Footer */}
      <Footer
        onSelectCategory={(cat) => navigateToHome(cat, '#bestsellers')}
        onOpenPolicy={(id) => setActivePolicyId(id)}
        hasMobileStickyBar={activeView === 'pdp'}
      />

      {/* Slide-Out AJAX Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddUpsell={handleAddUpsell}
        onClearCart={() => setCartItems([])}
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

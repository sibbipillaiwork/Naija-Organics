import React, { useState } from 'react';
import { OUDH_PDP_PRODUCT } from '../data/pdpData';
import PdpGallery from './PdpGallery';
import PdpBuyBox from './PdpBuyBox';
import PdpCommittedToNature from './PdpCommittedToNature';
import PdpAccordions from './PdpAccordions';
import PdpReviews from './PdpReviews';
import PdpRelatedRoutine from './PdpRelatedRoutine';
import MobileStickyAtc from './MobileStickyAtc';

/**
 * Shopify OS 2.0 Mapping: templates/product.json
 * Conversion-optimised, mobile-first Product Detail Page for
 * "Oudh & Green Tea Organic Body Wash".
 */
export default function ProductDetailPage({
  onAddPdpVariant,
  onBuyNowVariant,
  onAddRelatedToCart,
  onOpenRelatedProduct,
  cartSubtotal = 0,
}) {
  const product = OUDH_PDP_PRODUCT;
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // Sync gallery slide when switching packs
  const handleSelectVariant = (variant) => {
    setSelectedVariant(variant);
    if (typeof variant.imageIndex === 'number') {
      setActiveSlideIndex(variant.imageIndex);
    }
  };

  return (
    <div className="bg-[#fbf9eb]">
      {/* Main Above-the-Fold PDP Split (Mobile stacked: Gallery -> Buy Box; Desktop >=1024px: ~55% / 45%) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Left (~55% -> 7/12 on lg) */}
          <div className="lg:col-span-7">
            <PdpGallery
              product={product}
              activeSlideIndex={activeSlideIndex}
              onChangeSlide={setActiveSlideIndex}
            />
          </div>

          {/* Right (~45% -> 5/12 on lg) */}
          <div className="lg:col-span-5">
            <PdpBuyBox
              product={product}
              selectedVariant={selectedVariant}
              onSelectVariant={handleSelectVariant}
              qty={qty}
              onChangeQty={setQty}
              onAddToCart={onAddPdpVariant}
              onBuyNow={onBuyNowVariant}
              cartSubtotal={cartSubtotal}
            />
          </div>
        </div>
      </section>

      {/* Below-the-Fold Conversion Architecture */}
      <div className="space-y-14 sm:space-y-18">
        <PdpCommittedToNature />

        <PdpAccordions product={product} />

        <PdpReviews product={product} />

        <PdpRelatedRoutine
          onAddToCart={onAddRelatedToCart}
          onOpenProduct={onOpenRelatedProduct}
        />
      </div>

      {/* Always-Sticky Dual-Button Mobile Bottom Bar */}
      <MobileStickyAtc
        selectedVariant={selectedVariant}
        qty={qty}
        onAddToCart={onAddPdpVariant}
        onBuyNow={onBuyNowVariant}
      />
    </div>
  );
}

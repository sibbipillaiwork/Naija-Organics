import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { OUDH_PDP_PRODUCT } from '../data/pdpData';
import PdpGallery from './PdpGallery';
import PdpBuyBox from './PdpBuyBox';
import PdpBotanicalComparison from './PdpBotanicalComparison';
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
  onNavigateHome,
  onAddPdpVariant,
  onBuyNowVariant,
  onAddRelatedToCart,
  onOpenRelatedProduct,
  onOpenPolicy,
}) {
  const product = OUDH_PDP_PRODUCT;
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [showStickyAtc, setShowStickyAtc] = useState(false);
  const buyBoxRef = useRef(null);

  // Sync gallery slide when switching packs
  const handleSelectVariant = (variant) => {
    setSelectedVariant(variant);
    if (typeof variant.imageIndex === 'number') {
      setActiveSlideIndex(variant.imageIndex);
    }
  };

  // Show mobile sticky ATC bar only after main Buy Box scrolls out of view
  useEffect(() => {
    const target = buyBoxRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show sticky bar when Buy Box is scrolled past above the viewport
        const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setShowStickyAtc(scrolledPast);
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#fbf9eb] pb-16 lg:pb-0">
      {/* Compact Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 sm:pt-6 sm:pb-4"
      >
        <ol className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-[#8d7c68]">
          <li>
            <button
              type="button"
              onClick={() => onNavigateHome('all')}
              className="hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              Home
            </button>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <button
              type="button"
              onClick={() => onNavigateHome('skin-body')}
              className="hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              {product.categoryLabel}
            </button>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="text-[#1f2421] font-medium truncate max-w-[210px] sm:max-w-none">
            {product.title}
          </li>
        </ol>
      </nav>

      {/* Main Above-the-Fold PDP Split (Mobile stacked: Gallery -> Buy Box; Desktop >=1024px: ~55% / 45%) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Left (~55% -> 7/12 on lg, or custom 55/45 split) */}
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
              onAddToCart={onAddPdpVariant}
              onBuyNow={onBuyNowVariant}
              buyBoxRef={buyBoxRef}
            />
          </div>
        </div>
      </section>

      {/* Below-the-Fold Conversion Architecture */}
      <div className="space-y-14 sm:space-y-18">
        <PdpBotanicalComparison product={product} />

        <PdpAccordions product={product} onOpenPolicy={onOpenPolicy} />

        <PdpReviews product={product} />

        <PdpRelatedRoutine
          onAddToCart={onAddRelatedToCart}
          onOpenProduct={onOpenRelatedProduct}
        />
      </div>

      {/* Mobile Sticky Add-to-Cart Bar */}
      <MobileStickyAtc
        visible={showStickyAtc}
        product={product}
        selectedVariant={selectedVariant}
        onAddToCart={onAddPdpVariant}
      />
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { buildPdpProduct } from '../data/pdpData';
import PdpGallery from './PdpGallery';
import PdpBuyBox from './PdpBuyBox';
import PdpWhySkinLoves from './PdpWhySkinLoves';
import PdpCommittedToNature, { PDP_COMMITMENTS_SECTION_SETTINGS } from './PdpCommittedToNature';
import PdpRitualDetails, { PDP_RITUAL_SECTION_SETTINGS } from './PdpRitualDetails';
import PdpCraftVideo, { PDP_CRAFT_VIDEO_SECTION_SETTINGS } from './PdpCraftVideo';
import PdpAccordions from './PdpAccordions';
import PdpRelatedRoutine from './PdpRelatedRoutine';
import MobileStickyAtc from './MobileStickyAtc';

/**
 * Shopify OS 2.0 Mapping: templates/product.json
 * High-converting, mobile-first D2C PDP built in exact 5-block order:
 * 1. Above-the-Fold Gallery (55%) & Buy Box (45%)
 * 2. "Why Skin Loves This" (4-col desktop / 2x2 mobile visual benefit grid)
 * 3. "Committed to You & Nature" (High-contrast Forest Green banner)
 * 4. "Ritual Details" (3-step visual how-to-use strip)
 * 5. "Complete Your Ritual" (Pair With card row)
 */
export default function ProductDetailPage({
  catalogProduct,
  craftVideoSettings,
  onAddPdpVariant,
  onBuyNowVariant,
  onAddRelatedToCart,
  onOpenRelatedProduct,
}) {
  const product = buildPdpProduct(catalogProduct);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const inlineAtcRef = useRef(null);

  useEffect(() => {
    const nextProduct = buildPdpProduct(catalogProduct);
    setSelectedVariant(nextProduct.variants[0]);
    setQty(1);
    setActiveSlideIndex(0);
  }, [catalogProduct?.id]);

  const handleSelectVariant = (variant) => {
    setSelectedVariant(variant);
    if (typeof variant.imageIndex === 'number') {
      setActiveSlideIndex(variant.imageIndex);
    }
  };

  return (
    <div className="bg-white">
      {/* Block 1: Above-the-Fold Product Gallery (55%) & Buy Box (45%) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-7 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-5 sm:gap-6 lg:gap-10 items-start">
          <PdpGallery
            product={product}
            activeSlideIndex={activeSlideIndex}
            onChangeSlide={setActiveSlideIndex}
          />

          <PdpBuyBox
            product={product}
            selectedVariant={selectedVariant}
            onSelectVariant={handleSelectVariant}
            qty={qty}
            onChangeQty={setQty}
            inlineAtcRef={inlineAtcRef}
            onAddToCart={(variant, count) => onAddPdpVariant(product, variant, count)}
            onBuyNow={(variant, count) =>
              (onBuyNowVariant || onAddPdpVariant)(product, variant, count)
            }
          />
        </div>
      </section>

      {/* Block 2: "Why Skin Loves This" (Vilvah & Nat Habit Visual Benefit Grid) */}
      <PdpWhySkinLoves product={product} />

      {/* Block 3: "Committed to You & Nature" (High-Contrast Forest Green Band) */}
      <PdpCommittedToNature sectionSettings={PDP_COMMITMENTS_SECTION_SETTINGS} />

      {/* Block 4: "How It's Made" (Botanical Ingredient Gallery) */}
      <PdpRitualDetails
        product={product}
        sectionSettings={PDP_RITUAL_SECTION_SETTINGS}
      />

      {/* Block 4b: Craft Process Video (MP4 Input with Play/Pause & Hide Controls Option) */}
      <PdpCraftVideo
        sectionSettings={craftVideoSettings || PDP_CRAFT_VIDEO_SECTION_SETTINGS}
      />

      {/* Product Guide Accordions (Description, Key Benefits, Why Choose Naija, How to Use) */}
      <PdpAccordions product={product} />

      {/* Block 5: Complete Your Ritual (Pair With) */}
      <PdpRelatedRoutine
        currentProductId={product.id}
        onAddToCart={onAddRelatedToCart}
        onOpenProduct={onOpenRelatedProduct}
      />

      {/* Sticky Mobile Bottom Bar (appears once scrolled past inline Add to Cart) */}
      <MobileStickyAtc
        selectedVariant={selectedVariant}
        qty={qty}
        targetRef={inlineAtcRef}
        productId={product.id}
        onAddToCart={(variant, count) => onAddPdpVariant(product, variant, count)}
        onBuyNow={(variant, count) =>
          (onBuyNowVariant || onAddPdpVariant)(product, variant, count)
        }
      />
    </div>
  );
}

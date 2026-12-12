import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Play, Plus, X } from 'lucide-react';
import { PRODUCTS, VIDEO_REELS } from '../data/storeData';

/**
 * Section 11: Video Commerce — Influencer Reels ("In Real Routines")
 * - Desktop (1024px+): 4-column vertical 9:16 reel cards
 * - Mobile (<1024px): Horizontal swipeable carousel (`no-scrollbar`)
 * - Interactive vertical preview modal with creator routine steps & direct Add to Cart CTA
 */
export default function VideoCommerceSection({ onAddToCart, onOpenProduct }) {
  const [activeReel, setActiveReel] = useState(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  useEffect(() => {
    if (!activeReel) return undefined;
    setActiveStepIdx(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKeyDown);

    const stepTimer = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % (activeReel.steps?.length || 3));
    }, 2400);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      clearInterval(stepTimer);
    };
  }, [activeReel]);

  const activeReelProduct = activeReel
    ? PRODUCTS.find((p) => p.id === activeReel.productId) || PRODUCTS[0]
    : null;

  const activeVariant = activeReelProduct
    ? activeReelProduct.variants?.[0] || {
        label: activeReelProduct.volume,
        price: activeReelProduct.price,
        sku: activeReelProduct.sku,
      }
    : null;

  return (
    <section
      id="video-routines"
      className="py-8 sm:py-10 lg:py-11 bg-[#fbf9eb] border-t border-[#eae2da]"
      aria-labelledby="video-commerce-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2
            id="video-commerce-heading"
            className="font-editorial text-3xl sm:text-4xl text-[#1f2421]"
          >
            In Real Routines
          </h2>
          <p className="text-xs sm:text-sm text-[#8d7c68]">
            Creators & community members sharing daily rituals
          </p>
        </div>

        {/* Vertical 9:16 Creator Reel Cards */}
        <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar rounded-2xl lg:rounded-none py-1 lg:py-0">
          {VIDEO_REELS.map((reel, idx) => {
            const product = PRODUCTS.find((p) => p.id === reel.productId) || PRODUCTS[0];
            const defaultVariant = product.variants?.[0] || {
              label: product.volume,
              price: product.price,
              sku: product.sku,
            };

            return (
              <article
                key={reel.id}
                className={`snap-start group relative aspect-[9/15] rounded-3xl overflow-hidden border border-[#8d7c68]/25 shadow-[0_10px_26px_rgba(31,36,33,0.08)] ${
                  idx % 2 === 0 ? 'bg-[#e4ebdb]' : 'bg-[#eae2da]'
                }`}
              >
                {/* Full-Height Vertical Poster Visual */}
                <button
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  aria-label={`Watch ${reel.title} by ${reel.handle}`}
                  className="block w-full h-full cursor-pointer text-left"
                >
                  <img
                    src={reel.posterImage}
                    alt={`${reel.title} — ${reel.handle}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/80 via-[#1f2421]/10 to-[#1f2421]/30 pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Top Handle + Duration Bar */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#1f2421]/65 backdrop-blur-md text-[#fbf9eb] text-[10.5px] font-medium truncate">
                      {reel.handle}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#fbf9eb]/90 text-[#1f2421] text-[10px] font-semibold shrink-0">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Center Play Button Overlay */}
                  <span
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-13 h-13 rounded-full bg-[#fbf9eb]/92 group-hover:bg-[#4a6d52] text-[#4a6d52] group-hover:text-[#fbf9eb] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 motion-reduce:transition-none"
                    aria-hidden="true"
                  >
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </button>

                {/* Bottom Compact Linked Product Chip */}
                <div className="absolute bottom-3 inset-x-3 rounded-2xl bg-[#fbf9eb]/95 backdrop-blur-md border border-[#eae2da] p-2 flex items-center gap-2.5 shadow-md">
                  <button
                    type="button"
                    onClick={() => onOpenProduct && onOpenProduct(product)}
                    aria-label={`View ${product.title}`}
                    className="w-10 h-10 rounded-xl overflow-hidden bg-white shrink-0 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenProduct && onOpenProduct(product)}
                    className="min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <p className="text-[11px] font-semibold text-[#1f2421] truncate leading-tight">
                      {product.title}
                    </p>
                    <p className="text-[11px] font-semibold text-[#4a6d52] mt-0.5">
                      ₹{product.price}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product, defaultVariant, 1)}
                    aria-label={`Quick add ${product.title} to cart`}
                    className="w-8 h-8 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Vertical Video Preview Modal */}
      {activeReel && activeReelProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
        >
          <div
            className="fixed inset-0 bg-[#1f2421]/70 backdrop-blur-xs"
            onClick={() => setActiveReel(null)}
          />

          <div className="relative w-full max-w-[380px] aspect-[9/15.5] max-h-[88vh] rounded-3xl overflow-hidden bg-[#1f2421] border border-[#8d7c68]/40 shadow-2xl flex flex-col justify-between">
            <img
              src={activeReel.posterImage}
              alt={activeReel.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/92 via-[#1f2421]/25 to-[#1f2421]/55 pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Progress Segments + Creator Handle + Close */}
            <div className="relative z-10 p-4 space-y-3">
              <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                {(activeReel.steps || []).map((step, sIdx) => (
                  <span
                    key={step}
                    className={`h-1 rounded-full transition-colors duration-300 ${
                      sIdx <= activeStepIdx ? 'bg-[#dbb489]' : 'bg-[#fbf9eb]/35'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#fbf9eb]">
                    {activeReel.handle}
                  </p>
                  <p className="text-[10.5px] text-[#e4ebdb]">{activeReel.title}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  aria-label="Close reel preview"
                  className="w-9 h-9 rounded-full bg-[#fbf9eb]/90 text-[#1f2421] hover:bg-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Routine Steps + Linked Product + Direct Add to Cart */}
            <div className="relative z-10 p-4 space-y-3">
              <div className="rounded-2xl bg-[#1f2421]/75 backdrop-blur-md border border-[#fbf9eb]/15 p-3 space-y-1.5">
                <p className="text-[11px] text-[#eae2da] leading-snug">
                  “{activeReel.caption}”
                </p>
                <div className="flex items-center gap-2 pt-1 text-[11px] font-medium text-[#dbb489]">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{activeReel.steps?.[activeStepIdx]}</span>
                </div>
              </div>

              <div className="rounded-2xl bg-[#fbf9eb] p-3 space-y-2.5 shadow-lg">
                <div className="flex items-center gap-3">
                  <img
                    src={activeReelProduct.image}
                    alt={activeReelProduct.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#1f2421] truncate">
                      {activeReelProduct.title}
                    </p>
                    <p className="text-[11px] text-[#8d7c68]">
                      {activeReelProduct.volume} •{' '}
                      <strong className="text-[#4a6d52]">₹{activeReelProduct.price}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const target = activeReelProduct;
                      setActiveReel(null);
                      if (onOpenProduct) onOpenProduct(target);
                    }}
                    aria-label="View product page"
                    className="w-8 h-8 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(activeReelProduct, activeVariant, 1);
                    setActiveReel(null);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Add to Cart — ₹{activeReelProduct.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

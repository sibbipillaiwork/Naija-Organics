import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';

const RELATED_IDS = [
  'lavender-neroli-lotion',
  'chamomile-narangi-face-cleanser',
  'sandalwood-turmeric-soap',
  'saffron-lemon-face-cleanser',
];

/**
 * Shopify OS 2.0 Mapping: sections/related-products.liquid
 * Fixed-height cards with optimised typography and zero dead whitespace:
 * - Mobile & tablet: horizontal swipeable carousel (auto-cols-[68%] / sm:auto-cols-[44%])
 * - Desktop (>=1024px): crisp 4-column grid
 */
export default function PdpRelatedRoutine({ onAddToCart, onOpenProduct }) {
  const trackRef = useRef(null);
  const related = RELATED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.7);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section className="py-10 sm:py-14 bg-[#fbf9eb]" aria-labelledby="routine-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-7">
          <h2 id="routine-heading" className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#1f2421]">
            Complete Your Daily Routine
          </h2>

          {/* Carousel Controls on Mobile/Tablet */}
          <div className="flex items-center gap-1.5 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll previous product"
              className="w-8 h-8 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll next product"
              className="w-8 h-8 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-3.5 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 pb-2.5 lg:pb-0 drawer-scroll"
        >
          {related.map((item) => {
            const defaultVariant = item.variants[item.defaultVariantIndex || 0];
            const badgeTone =
              item.badgeTone === 'forest' || item.badge === 'Bestseller'
                ? 'bg-[#4a6d52] text-[#fbf9eb]'
                : 'bg-[#8d7c68] text-[#fbf9eb]';

            return (
              <article
                key={item.id}
                className="snap-start h-[344px] sm:h-[372px] lg:h-[388px] group rounded-2xl bg-white border border-[#eae2da] hover:border-[#4a6d52]/40 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Fixed-Height Image Frame */}
                <button
                  type="button"
                  onClick={() => onOpenProduct(item)}
                  className="relative block w-full h-[180px] sm:h-[202px] lg:h-[214px] bg-[#fbf9eb] overflow-hidden cursor-pointer shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-wider ${badgeTone}`}
                  >
                    {item.badge}
                  </span>
                </button>

                {/* Tight, Uniformly Proportioned Content Body */}
                <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between min-h-0">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] sm:text-[10.5px]">
                      <span className="text-[#8d7c68] uppercase tracking-wider font-semibold">
                        {defaultVariant.label}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1f2421]">
                        <Star className="w-3 h-3 fill-[#dbb489] text-[#dbb489]" />
                        {item.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="font-editorial text-[17px] sm:text-[18.5px] text-[#1f2421] leading-[1.2] line-clamp-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(item)}
                        className="text-left hover:text-[#4a6d52] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>

                    <p className="text-[11px] sm:text-[11.5px] text-[#525854] leading-[1.4] line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Compact Footer Action */}
                  <div className="pt-2.5 border-t border-[#eae2da] flex items-center justify-between gap-3 shrink-0">
                    <span className="text-[15px] sm:text-base font-semibold text-[#1f2421] shrink-0">
                      ₹{defaultVariant.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, defaultVariant, 1)}
                      className="flex-1 px-4 py-2 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-[11.5px] sm:text-xs font-medium flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

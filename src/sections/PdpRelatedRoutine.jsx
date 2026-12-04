import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';

const RELATED_IDS = [
  'lavender-neroli-lotion',
  'chamomile-narangi-body-cleanser',
  'sandalwood-turmeric-soap',
  'saffron-lemon-face-cleanser',
];

/**
 * Shopify OS 2.0 Mapping: sections/related-products.liquid
 * Complete Your Routine / Related Products without blanket "Sale" badges.
 */
export default function PdpRelatedRoutine({ onAddToCart, onOpenProduct }) {
  const related = RELATED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  return (
    <section className="py-14 sm:py-18 bg-[#fbf9eb]" aria-labelledby="routine-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold mb-1">
              Pair With Oudh & Green Tea
            </p>
            <h2 id="routine-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
              Complete Your Daily Routine
            </h2>
          </div>
          <p className="text-xs text-[#525854] max-w-sm">
            Layer calming botanical hydration after your shower with COSMOS Organic essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => {
            const defaultVariant = item.variants[item.defaultVariantIndex || 0];
            const badgeTone =
              item.badgeTone === 'forest'
                ? 'bg-[#4a6d52] text-[#fbf9eb]'
                : 'bg-[#8d7c68] text-[#fbf9eb]';

            return (
              <article
                key={item.id}
                className="group rounded-2xl bg-white border border-[#eae2da] hover:border-[#4a6d52]/40 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(item)}
                    className="relative block w-full aspect-[4/4] bg-[#fbf9eb] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${badgeTone}`}
                    >
                      {item.badge}
                    </span>
                  </button>

                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#8d7c68] uppercase tracking-wider font-medium">
                        {defaultVariant.label}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#1f2421]">
                        <Star className="w-3 h-3 fill-[#dbb489] text-[#dbb489]" />
                        {item.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl text-[#1f2421] leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(item)}
                        className="text-left hover:text-[#4a6d52] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="text-xs text-[#525854] line-clamp-2">{item.subtitle}</p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-3 border-t border-[#eae2da] flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-[#1f2421]">
                    ₹{defaultVariant.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item, defaultVariant, 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

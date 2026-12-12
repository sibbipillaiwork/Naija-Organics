import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SHOP_CATEGORIES } from '../data/storeData';

/**
 * Section 2: Shop By Categories
 * - Desktop: Single horizontal row of 6 cards (lg:grid-cols-6)
 * - Mobile: Stacked 2-column grid (3 rows, no horizontal swipe)
 * - Full-width rounded CTA bar below: "View all products →"
 */
export default function CollectionGrid({ onSelectCategory, onViewAllProducts }) {
  const handleCardClick = (cat) => {
    if (cat.filter && onSelectCategory) {
      onSelectCategory(cat.filter);
    }
    const target = document.querySelector(cat.anchor);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="shop-categories"
      className="py-8 sm:py-10 lg:py-11 bg-[#fbf9eb]"
      aria-labelledby="categories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <h2
          id="categories-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
        >
          Shop By Categories
        </h2>

        {/* 6 Category Cards: Mobile Carousel | 6-Across Desktop */}
        <div className="grid grid-flow-col auto-cols-[62%] sm:auto-cols-[34%] lg:grid-flow-row lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar rounded-2xl lg:rounded-none py-1 lg:py-0">
          {SHOP_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCardClick(cat)}
              className={`snap-start group relative aspect-[3/3.6] rounded-2xl overflow-hidden border border-[#eae2da] ${cat.bgTone} text-left cursor-pointer shadow-[0_4px_16px_rgba(31,36,33,0.04)]`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              {/* Bottom Dark Gradient Scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/78 via-[#1f2421]/15 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                <span className="font-sans text-xs sm:text-[13px] font-medium text-[#fbf9eb] leading-snug">
                  {cat.title}
                </span>
                <span className="w-7 h-7 rounded-full bg-[#fbf9eb]/90 group-hover:bg-[#4a6d52] text-[#1f2421] group-hover:text-[#fbf9eb] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Full-Width Rounded Bar CTA */}
        <button
          type="button"
          onClick={onViewAllProducts}
          className="w-full py-3.5 px-6 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
        >
          <span>View all products</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

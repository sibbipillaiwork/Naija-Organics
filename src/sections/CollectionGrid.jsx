import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: sections/collection-list.liquid
 * 4 curated category cards with smooth hover zoom and direct collection filtering.
 */
export default function CollectionGrid({ onSelectCategory }) {
  const handleCardClick = (cat) => {
    if (cat.scrollTo) {
      const el = document.querySelector(cat.scrollTo);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onSelectCategory(cat.id);
    const el = document.querySelector('#bestsellers');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-14 sm:py-18 bg-[#fbf9eb]" aria-labelledby="categories-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold mb-1.5">
              Curated Formulations
            </p>
            <h2 id="categories-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
              Shop by Category
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#525854] max-w-md">
            Thoughtfully formulated personal care crafted around traditional Indian botanicals and certified organic standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCardClick(cat)}
              className="group text-left rounded-2xl overflow-hidden bg-white border border-[#eae2da] hover:border-[#4a6d52]/40 transition-all duration-300 shadow-[0_4px_20px_rgba(31,36,33,0.03)] hover:shadow-[0_14px_34px_rgba(74,109,82,0.10)] cursor-pointer flex flex-col"
            >
              <div className={`relative w-full aspect-[4/4.2] overflow-hidden ${cat.bgTone}`}>
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#fbf9eb]/90 backdrop-blur-xs text-[10px] font-medium tracking-wide text-[#4a6d52] border border-[#eae2da]">
                  {cat.count}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex items-start justify-between gap-2 flex-1">
                <div>
                  <h3 className="font-editorial text-xl text-[#1f2421] group-hover:text-[#4a6d52] transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#525854] mt-1 leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#eae2da]/60 group-hover:bg-[#4a6d52] text-[#1f2421] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 mt-0.5">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { CONCERNS, PRODUCTS } from '../data/storeData';
import HomeProductCard from '../components/HomeProductCard';

/**
 * Section 5: Shop By Concerns (Interactive UI)
 * Mint Green (#e4ebdb) band with concern filter pills, live botanical routine note,
 * and dynamically filtered Naija Organics product cards.
 */
export default function ShopByConcerns({
  selectedConcernId,
  onSelectConcern,
  onAddToCart,
  onOpenProduct,
}) {
  const activeConcern =
    CONCERNS.find((c) => c.id === selectedConcernId) || CONCERNS[0];
  const matchingProducts = PRODUCTS.filter((p) =>
    p.concerns.includes(activeConcern.id)
  ).slice(0, 4);

  return (
    <section
      id="shop-concerns"
      className="py-14 sm:py-18 bg-[#e4ebdb] border-y border-[#eae2da]"
      aria-labelledby="concerns-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 id="concerns-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Shop By Concerns
          </h2>
          <p className="text-xs sm:text-sm text-[#525854]">
            Targeted botanical rituals crafted with COSMOS Organic standards
          </p>
        </div>

        {/* Interactive Concern Filter Pills */}
        <div
          className="flex items-center lg:justify-center gap-2 overflow-x-auto pb-1 drawer-scroll -mx-4 px-4 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="Filter rituals by concern"
        >
          {CONCERNS.map((concern) => {
            const active = concern.id === activeConcern.id;
            return (
              <button
                key={concern.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectConcern(concern.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#4a6d52] text-[#fbf9eb] shadow-xs'
                    : 'bg-[#fbf9eb] text-[#1f2421] border border-[#eae2da] hover:border-[#4a6d52]'
                }`}
              >
                {concern.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Botanical Routine Note */}
        <p className="text-center text-xs sm:text-[13px] text-[#1f2421] bg-[#fbf9eb]/80 border border-[#eae2da] rounded-2xl px-4 py-3 max-w-2xl mx-auto leading-relaxed">
          {activeConcern.routineNote}
        </p>

        {/* Filtered Product Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {matchingProducts.map((product) => (
            <HomeProductCard
              key={product.id}
              product={product}
              badgeText={product.badge}
              badgeTone={product.badge === 'Bestseller' ? 'forest' : 'brown'}
              bgToneClass="bg-[#eae2da]/45"
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

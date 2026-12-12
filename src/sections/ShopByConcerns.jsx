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
      className="py-8 sm:py-11 bg-[#e4ebdb] border-y border-[#eae2da]"
      aria-labelledby="concerns-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 id="concerns-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Shop By Concerns
          </h2>
        </div>

        {/* Interactive Concern Filter Pills */}
        <div
          className="flex items-center lg:justify-center gap-2 overflow-x-auto pb-1 no-scrollbar"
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

        {/* Filtered Product Cards: Mobile Carousel | 4-Col Desktop */}
        <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar rounded-2xl lg:rounded-none py-1 lg:py-0">
          {matchingProducts.map((product) => (
            <div key={product.id} className="snap-start h-full [&>article]:h-full">
              <HomeProductCard
                product={product}
                badgeText={product.badge}
                badgeTone={product.badge === 'Bestseller' ? 'forest' : 'brown'}
                bgToneClass="bg-[#eae2da]/45"
                onAddToCart={onAddToCart}
                onOpenProduct={onOpenProduct}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

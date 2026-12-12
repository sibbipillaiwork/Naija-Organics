import React from 'react';
import { PRODUCTS } from '../data/storeData';
import HomeProductCard from '../components/HomeProductCard';

const PAIR_IDS = [
  'lavender-neroli-lotion',
  'amla-mulethi-hair-conditioner',
  'sandalwood-turmeric-soap',
  'saffron-lemon-face-cleanser',
  'hibiscus-brahmi-hair-cleanser',
];

/**
 * Block 5: Complete Your Ritual (Pair With)
 * Uses the exact `HomeProductCard` anatomy from New Launches / Bestsellers:
 * - Desktop (1024px+): 4-column grid
 * - Mobile & Tablet (< 1024px): Horizontal scrollable snap carousel (zero stacking, no scrollbar line)
 */
export default function PdpRelatedRoutine({
  currentProductId,
  onAddToCart,
  onOpenProduct,
}) {
  const related = PAIR_IDS.filter((id) => id !== currentProductId)
    .slice(0, 4)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section
      className="py-8 sm:py-10 lg:py-11 bg-[#fbf9eb] border-t border-[#eae2da]"
      aria-labelledby="complete-ritual-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="text-center space-y-1.5">
          <h2
            id="complete-ritual-heading"
            className="font-editorial text-3xl sm:text-4xl text-[#1f2421]"
          >
            Complete Your Ritual
          </h2>
          <p className="text-xs sm:text-sm text-[#8d7c68]">
            Pair with small-batch botanical essentials for daily nourishment
          </p>
        </div>

        <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar rounded-2xl lg:rounded-none py-1 lg:py-0">
          {related.map((item, idx) => (
            <div key={item.id} className="snap-start h-full [&>article]:h-full">
              <HomeProductCard
                product={item}
                badgeText={item.isEcocertCertified ? 'COSMOS Organic' : item.badge}
                badgeTone={item.isEcocertCertified ? 'brown' : 'forest'}
                bgToneClass={idx % 2 === 0 ? 'bg-[#e4ebdb]/60' : 'bg-[#eae2da]/60'}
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

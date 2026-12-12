import React from 'react';
import { PRODUCTS } from '../data/storeData';
import HomeProductCard from '../components/HomeProductCard';

const NEW_LAUNCH_IDS = [
  'hibiscus-brahmi-hair-cleanser',
  'oudh-green-tea-body-cleanser',
  'saffron-lemon-face-cleanser',
  'rose-handmade-soap',
];

const BESTSELLER_IDS = [
  'oudh-green-tea-body-cleanser',
  'hibiscus-brahmi-hair-cleanser',
  'amla-mulethi-hair-conditioner',
  'sandalwood-turmeric-soap',
];

/**
 * Section 3: New Launches (4-col desktop / 2-col mobile)
 */
export function NewLaunchesSection({ onAddToCart, onOpenProduct }) {
  const items = NEW_LAUNCH_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  return (
    <section
      id="new-launches"
      className="py-8 sm:py-10 lg:py-11 bg-[#fbf9eb] border-t border-[#eae2da]/70"
      aria-labelledby="new-launches-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <h2
          id="new-launches-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
        >
          New Launches
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {items.map((product, idx) => (
            <HomeProductCard
              key={product.id}
              product={product}
              badgeText="New"
              badgeTone="forest"
              bgToneClass={idx % 2 === 0 ? 'bg-[#e4ebdb]/60' : 'bg-[#eae2da]/60'}
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 4: Bestsellers (4-col desktop / 2-col mobile)
 */
export function BestsellersSection({ onAddToCart, onOpenProduct }) {
  const items = BESTSELLER_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

  return (
    <section
      id="bestsellers"
      className="py-8 sm:py-10 lg:py-11 bg-[#fbf9eb]"
      aria-labelledby="bestsellers-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <h2
          id="bestsellers-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
        >
          Bestsellers
        </h2>

        <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] lg:grid-flow-row lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar rounded-2xl lg:rounded-none py-1 lg:py-0">
          {items.map((product, idx) => (
            <div key={product.id} className="snap-start h-full [&>article]:h-full">
              <HomeProductCard
                product={product}
                badgeText={product.isEcocertCertified ? 'COSMOS Organic' : 'Bestseller'}
                badgeTone={product.isEcocertCertified ? 'brown' : 'forest'}
                bgToneClass={idx % 2 === 0 ? 'bg-[#eae2da]/60' : 'bg-[#e4ebdb]/60'}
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

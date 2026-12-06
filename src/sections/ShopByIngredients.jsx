import React from 'react';
import { INGREDIENTS_SHOWCASE, PRODUCTS } from '../data/storeData';
import HomeProductCard from '../components/HomeProductCard';

/**
 * Section 8: Shop By Ingredients (Interactive)
 * Highlights active botanical hero duo & dynamically filters matching Naija Organics products.
 */
export default function ShopByIngredients({
  selectedIngredientId,
  onSelectIngredient,
  onAddToCart,
  onOpenProduct,
}) {
  const activeIngredient =
    INGREDIENTS_SHOWCASE.find((i) => i.id === selectedIngredientId) ||
    INGREDIENTS_SHOWCASE[0];

  const matchingProducts = PRODUCTS.filter(
    (p) => p.ingredientKey === activeIngredient.id
  );

  return (
    <section
      id="shop-ingredients"
      className="py-14 sm:py-18 bg-[#eae2da]/50 border-y border-[#eae2da]"
      aria-labelledby="ingredients-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 id="ingredients-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Shop By Ingredients
          </h2>
          <p className="text-xs sm:text-sm text-[#525854]">
            Pure botanicals & certified organic extracts crafted in small batches
          </p>
        </div>

        {/* 6 Interactive Ingredient Cards */}
        <div className="grid grid-flow-col auto-cols-[44%] sm:grid-flow-row sm:grid-cols-3 lg:grid-cols-6 gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 drawer-scroll -mx-4 px-4 sm:mx-0 sm:px-0">
          {INGREDIENTS_SHOWCASE.map((ing) => {
            const active = ing.id === activeIngredient.id;
            return (
              <button
                key={ing.id}
                type="button"
                onClick={() => onSelectIngredient(ing.id)}
                aria-pressed={active}
                className={`group rounded-2xl p-2.5 border text-left transition-all cursor-pointer flex flex-col gap-2.5 ${
                  active
                    ? 'bg-[#4a6d52] border-[#4a6d52] text-[#fbf9eb] shadow-md'
                    : 'bg-[#fbf9eb] border-[#eae2da] hover:border-[#4a6d52]/40 text-[#1f2421]'
                }`}
              >
                <div className="w-full aspect-[4/3.6] rounded-xl overflow-hidden bg-[#e4ebdb]">
                  <img
                    src={ing.image}
                    alt={ing.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-0.5">
                  <p className="text-xs font-semibold leading-snug">{ing.name}</p>
                  <p
                    className={`text-[10.5px] mt-0.5 leading-tight ${
                      active ? 'text-[#e4ebdb]' : 'text-[#8d7c68]'
                    }`}
                  >
                    {ing.benefit}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Matching Botanical Formulations */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 pt-1">
          {matchingProducts.map((product) => (
            <HomeProductCard
              key={product.id}
              product={product}
              badgeText={activeIngredient.name}
              badgeTone="forest"
              bgToneClass="bg-[#e4ebdb]/55"
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

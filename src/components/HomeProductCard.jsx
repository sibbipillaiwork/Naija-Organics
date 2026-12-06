import React from 'react';

/**
 * Shared Shopify Product Card for New Launches, Bestsellers, Concerns & Ingredients.
 * Enforces strict single-SKU pricing rule: clean ₹ price only (never "Sale" badges or slashed MRP).
 */
export default function HomeProductCard({
  product,
  badgeText,
  badgeTone = 'forest',
  bgToneClass = 'bg-[#e4ebdb]/55',
  onAddToCart,
  onOpenProduct,
}) {
  const pill = badgeText || product.badge;
  const pillClasses =
    badgeTone === 'brown'
      ? 'bg-[#8d7c68] text-[#fbf9eb]'
      : 'bg-[#4a6d52] text-[#fbf9eb]';

  const defaultVariant = product.variants?.[0] || {
    label: product.volume,
    price: product.price,
    sku: product.sku,
  };

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-[#fbf9eb] border border-[#eae2da] hover:border-[#4a6d52]/40 overflow-hidden transition-all duration-300 shadow-[0_3px_14px_rgba(31,36,33,0.02)] hover:shadow-[0_12px_28px_rgba(74,109,82,0.08)]">
      <div>
        {/* 4:5 Image Frame */}
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={`View ${product.title}`}
          className={`relative block w-full aspect-[4/5] ${bgToneClass} overflow-hidden cursor-pointer`}
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {pill && (
            <span
              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${pillClasses}`}
            >
              {pill}
            </span>
          )}
        </button>

        {/* Card Copy */}
        <div className="p-3 sm:p-4 space-y-1">
          <p className="text-[10px] uppercase tracking-wider text-[#8d7c68] font-medium">
            {product.volume}
          </p>
          <h3 className="font-sans text-[13px] sm:text-sm font-semibold text-[#1f2421] leading-snug line-clamp-2 min-h-[2.4em]">
            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="text-left hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              {product.title}
            </button>
          </h3>
          <p className="text-[11px] sm:text-xs text-[#525854] truncate">
            {product.subtitle}
          </p>
        </div>
      </div>

      {/* Clean Single Price + Full-Width Add to Cart */}
      <div className="px-3 sm:px-4 pb-3.5 sm:pb-4 pt-1 space-y-2.5">
        <p className="text-sm sm:text-base font-semibold text-[#1f2421]">
          ₹{product.price}
        </p>
        <button
          type="button"
          onClick={() => onAddToCart(product, defaultVariant, 1)}
          className="w-full py-2.5 px-3 rounded-xl bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-medium transition-colors cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

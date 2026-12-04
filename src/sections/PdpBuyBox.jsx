import React from 'react';
import { Star, Plus, Minus, Check, Leaf, ShieldCheck, Truck } from 'lucide-react';
import ActiveOffers from './ActiveOffers';

/**
 * Shopify OS 2.0 Mapping: sections/main-product.liquid (Buy Box Block)
 * Redesigned luxury apothecary Buy Box:
 * - Clean Title + 1-line benefit subtitle
 * - Clickable 4.8 ★ rating scroll-to-#reviews anchor
 * - Dynamic price + Pack/Size Pills
 * - Redesigned tactile Quantity + Add to Cart + Buy It Now card (Desktop >=1024px)
 * - Quantity selector + Active Offers accessible on all viewports;
 *   on mobile (<1024px) Add to Cart & Buy It Now stay pinned in MobileStickyAtc.
 */
export default function PdpBuyBox({
  product,
  selectedVariant,
  onSelectVariant,
  qty,
  onChangeQty,
  onAddToCart,
  onBuyNow,
}) {
  const isMultiPack = Boolean(selectedVariant.compareAtPrice);
  const savings = isMultiPack
    ? selectedVariant.compareAtPrice - selectedVariant.price
    : 0;

  return (
    <div className="space-y-5">
      {/* Title & 1-Line Benefit Subtitle */}
      <div>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] text-[#1f2421]">
          {product.title}
        </h1>
        <p className="text-sm sm:text-base text-[#525854] mt-2 leading-snug">
          {product.subtitle}
        </p>
      </div>

      {/* Compact Social Proof Row (Clickable anchor to #reviews) */}
      <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#eae2da]">
        <a
          href="#reviews"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="w-3.5 h-3.5 fill-[#dbb489] text-[#dbb489]"
              />
            ))}
          </span>
          <span className="text-xs font-semibold text-[#1f2421]">{product.rating}</span>
          <span className="text-xs text-[#525854] underline decoration-[#8d7c68]/50 underline-offset-2">
            {product.reviewCount} Verified Reviews
          </span>
        </a>
      </div>

      {/* Price Display */}
      <div className="space-y-1">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-2xl sm:text-3xl font-semibold text-[#1f2421]">
            ₹{selectedVariant.price}
          </span>
          {isMultiPack && (
            <>
              <span className="text-base text-[#8d7c68] line-through">
                ₹{selectedVariant.compareAtPrice}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[11px] font-semibold">
                Save ₹{savings}
              </span>
            </>
          )}
        </div>
        <p className="text-[11.5px] text-[#525854]">
          MRP inclusive of all taxes • {selectedVariant.stockNote}
        </p>
      </div>

      {/* Variant Selector: Mobile-First 3-Column Compact Pack Tiles */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8d7c68]">
            Choose Pack Size
          </span>
          <span className="text-xs font-medium text-[#1f2421]">
            {selectedVariant.label}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-0.5" role="radiogroup" aria-label="Pack size">
          {product.variants.map((variant) => {
            const active = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectVariant(variant)}
                className={`text-left px-2.5 py-2.5 sm:p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[76px] ${
                  active
                    ? 'bg-[#e4ebdb]/85 border-[#4a6d52] ring-1 ring-[#4a6d52]'
                    : 'bg-white border-[#eae2da] hover:border-[#8d7c68]'
                }`}
              >
                <div>
                  <p className="text-[11.5px] sm:text-xs font-semibold text-[#1f2421] leading-tight">
                    {variant.packTitle}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-[#8d7c68] mt-0.5 leading-tight">
                    {variant.packSub}
                  </p>
                </div>

                <div className="flex flex-wrap items-baseline gap-1 mt-2">
                  <span className="text-[13px] sm:text-sm font-semibold text-[#4a6d52]">
                    ₹{variant.price}
                  </span>
                  {variant.compareAtPrice && (
                    <span className="text-[10px] sm:text-[11px] text-[#8d7c68] line-through">
                      ₹{variant.compareAtPrice}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Redesigned Purchase Action Card */}
      <div className="rounded-2xl bg-white border border-[#eae2da] p-3.5 sm:p-4 space-y-3 shadow-[0_6px_22px_rgba(31,36,33,0.03)]">
        {/* Sleek Capsule Quantity Selector Row */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d7c68]">
            Quantity
          </span>

          <div className="inline-flex items-center rounded-full bg-[#fbf9eb] border border-[#eae2da] p-1 gap-1">
            <button
              type="button"
              disabled={qty <= 1}
              onClick={() => onChangeQty(Math.max(1, qty - 1))}
              aria-label="Decrease quantity"
              className="w-8 h-8 rounded-full bg-white border border-[#eae2da]/70 hover:border-[#4a6d52] hover:bg-[#e4ebdb]/60 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span
              className="w-8 text-center text-sm font-semibold text-[#1f2421]"
              aria-live="polite"
            >
              {qty}
            </span>
            <button
              type="button"
              onClick={() => onChangeQty(qty + 1)}
              aria-label="Increase quantity"
              className="w-8 h-8 rounded-full bg-white border border-[#eae2da]/70 hover:border-[#4a6d52] hover:bg-[#e4ebdb]/60 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Desktop Inline Action Buttons (Mobile uses sticky bottom bar so zero duplicate buttons) */}
        <div className="hidden lg:grid grid-cols-2 gap-2.5 pt-0.5">
          <button
            type="button"
            onClick={() => onAddToCart(selectedVariant, qty)}
            className="btn-shimmer min-h-[48px] px-4 py-3 rounded-xl bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-sm font-semibold tracking-wide flex items-center justify-center transition-colors cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a6d52]"
          >
            <span>Add to Cart</span>
          </button>

          <button
            type="button"
            onClick={() => onBuyNow(selectedVariant, qty)}
            className="min-h-[48px] px-4 py-3 rounded-xl border-[1.5px] border-[#4a6d52] bg-[#fbf9eb] hover:bg-[#e4ebdb]/75 text-[#4a6d52] text-sm font-semibold tracking-wide flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a6d52]"
          >
            <span>Buy It Now</span>
          </button>
        </div>

        {/* Clean Icon Micro-Trust Bar */}
        <div className="pt-2.5 border-t border-[#eae2da] grid grid-cols-3 gap-2 text-[10.5px] font-medium text-[#4a6d52]">
          <span className="inline-flex items-center justify-center gap-1 text-center">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>COSMOS Certified</span>
          </span>
          <span className="inline-flex items-center justify-center gap-1 text-center">
            <Leaf className="w-3.5 h-3.5 shrink-0" />
            <span>100% Vegan</span>
          </span>
          <span className="inline-flex items-center justify-center gap-1 text-center">
            <Truck className="w-3.5 h-3.5 shrink-0" />
            <span>Free Ship ₹499+</span>
          </span>
        </div>
      </div>

      {/* Lean Active Offers Around Add to Cart */}
      <ActiveOffers />

      {/* Compact Highlights Summary */}
      <div className="rounded-2xl bg-[#e4ebdb]/55 border border-[#eae2da] p-4 space-y-2">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#4a6d52] font-semibold flex items-center gap-1.5">
          <Leaf className="w-3.5 h-3.5" />
          <span>Why Skin Loves This Formula</span>
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1f2421]">
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#4a6d52] shrink-0" />
            <span>98.75% Natural Origin Ingredients</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#4a6d52] shrink-0" />
            <span>Zero Sulphates, Parabens & Silicones</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#4a6d52] shrink-0" />
            <span>Organic Aloe Juice & Green Tea Base</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#4a6d52] shrink-0" />
            <span>Small-Batch Crafted in Karnataka</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

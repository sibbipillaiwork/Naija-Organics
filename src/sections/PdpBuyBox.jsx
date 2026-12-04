import React, { useState } from 'react';
import { Star, ShoppingBag, Zap, Plus, Minus, ShieldCheck, Check, Leaf } from 'lucide-react';

/**
 * Shopify OS 2.0 Mapping: sections/main-product.liquid (Buy Box Block)
 * Tight, scannable conversion Buy Box:
 * - Title + 1-line benefit subtitle
 * - Clickable 4.8 ★ rating scroll-to-#reviews anchor
 * - Dynamic price + Pack/Size Pills (NO "Sale" badge on single base bottle!)
 * - Quantity selector + Full-width Forest Green Add to Cart + Buy It Now
 * - Single compact micro-trust line right beneath CTAs
 */
export default function PdpBuyBox({
  product,
  selectedVariant,
  onSelectVariant,
  onAddToCart,
  onBuyNow,
  buyBoxRef,
}) {
  const [qty, setQty] = useState(1);

  const isMultiPack = Boolean(selectedVariant.compareAtPrice);
  const savings = isMultiPack
    ? selectedVariant.compareAtPrice - selectedVariant.price
    : 0;

  return (
    <div ref={buyBoxRef} className="space-y-5">
      {/* Category & COSMOS Tag */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-[10.5px] font-semibold uppercase tracking-[0.12em]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ECOCERT COSMOS Organic</span>
        </span>
        <span className="text-[11px] font-medium text-[#8d7c68]">
          SKU: {selectedVariant.sku}
        </span>
      </div>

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
        <span className="text-[11px] text-[#4a6d52] font-medium">
          Synced Amazon + Store Reviews
        </span>
      </div>

      {/* Price Display (Follows Strict Pricing Rule: No artificial discount on Single Bottle) */}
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

      {/* Variant Selector: Pack / Size Pills */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8d7c68]">
            Choose Pack Size
          </span>
          <span className="text-xs font-medium text-[#1f2421]">
            {selectedVariant.label}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="Pack size">
          {product.variants.map((variant) => {
            const active = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectVariant(variant)}
                className={`relative text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#e4ebdb]/80 border-[#4a6d52] ring-1 ring-[#4a6d52]'
                    : 'bg-white border-[#eae2da] hover:border-[#8d7c68]'
                }`}
              >
                {variant.badge && (
                  <span className="inline-block mb-1 px-2 py-0.5 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[9.5px] font-semibold uppercase tracking-wide">
                    {variant.badge}
                  </span>
                )}
                <p className="text-xs font-semibold text-[#1f2421] leading-snug">
                  {variant.label}
                </p>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-sm font-semibold text-[#4a6d52]">₹{variant.price}</span>
                  {variant.compareAtPrice && (
                    <span className="text-[11px] text-[#8d7c68] line-through">
                      ₹{variant.compareAtPrice}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity + Primary CTAs */}
      <div className="space-y-3 pt-1">
        <div className="flex items-stretch gap-2.5">
          {/* Quantity Stepper */}
          <div className="inline-flex items-center rounded-full border border-[#eae2da] bg-white px-1 shrink-0">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-10 h-12 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-[#1f2421]" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-10 h-12 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Add to Cart CTA */}
          <button
            type="button"
            onClick={() => onAddToCart(selectedVariant, qty)}
            className="flex-1 min-h-[48px] px-6 py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a6d52]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Cart — ₹{selectedVariant.price * qty}</span>
          </button>
        </div>

        {/* Buy It Now Secondary Action */}
        <button
          type="button"
          onClick={() => onBuyNow(selectedVariant, qty)}
          className="w-full min-h-[46px] px-6 py-3 rounded-full bg-[#1f2421] hover:bg-[#353b37] text-[#fbf9eb] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Zap className="w-4 h-4 text-[#dbb489]" />
          <span>Buy It Now</span>
        </button>

        {/* Compact Micro-Trust Line */}
        <p className="text-center text-[11px] sm:text-xs font-medium text-[#4a6d52] pt-0.5">
          ECOCERT COSMOS Certified • 100% Vegan • Free Shipping Above ₹499
        </p>
      </div>

      {/* Compact Desktop Highlights Summary */}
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

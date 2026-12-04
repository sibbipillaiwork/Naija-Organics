import React from 'react';
import { ShoppingBag } from 'lucide-react';

/**
 * Shopify OS 2.0 Mapping: snippets/sticky-add-to-cart.liquid
 * Appears smoothly on mobile (<1024px) once the main Buy Box scrolls out of view.
 */
export default function MobileStickyAtc({ visible, product, selectedVariant, onAddToCart }) {
  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#fbf9eb]/95 backdrop-blur-md border-t border-[#eae2da] shadow-[0_-8px_24px_rgba(31,36,33,0.08)] px-4 py-3 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-editorial text-base text-[#1f2421] truncate leading-tight">
            {product.title}
          </p>
          <p className="text-xs text-[#4a6d52] font-semibold mt-0.5">
            {selectedVariant.shortLabel} • ₹{selectedVariant.price}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(selectedVariant, 1)}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold tracking-wide shrink-0 cursor-pointer shadow-sm"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';

/**
 * Shopify OS 2.0 Mapping: snippets/sticky-add-to-cart.liquid
 * Sticky mobile (<1024px) bar that smoothly reveals ONLY after the user scrolls
 * past the inline Add to Cart & Buy It Now buttons in PdpBuyBox.
 */
export default function MobileStickyAtc({
  selectedVariant,
  qty,
  targetRef,
  productId,
  onAddToCart,
  onBuyNow,
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const evaluateVisibility = () => {
      const el = targetRef?.current;
      if (!el) {
        setIsVisible(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      // Reveal once the inline Add to Cart button row scrolls past the sticky mobile bar (~56px)
      setIsVisible(rect.bottom <= 56);
    };

    evaluateVisibility();

    window.addEventListener('scroll', evaluateVisibility, { passive: true });
    window.addEventListener('resize', evaluateVisibility, { passive: true });

    let observer;
    if (typeof IntersectionObserver !== 'undefined' && targetRef?.current) {
      observer = new IntersectionObserver(evaluateVisibility, {
        threshold: [0, 1],
      });
      observer.observe(targetRef.current);
    }

    return () => {
      window.removeEventListener('scroll', evaluateVisibility);
      window.removeEventListener('resize', evaluateVisibility);
      observer?.disconnect();
    };
  }, [targetRef, productId]);

  const lineTotal = selectedVariant.price * qty;

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#fbf9eb]/95 backdrop-blur-md border-t border-[#eae2da] shadow-[0_-8px_24px_rgba(31,36,33,0.10)] px-3.5 pt-2 pb-2.5 transition-all duration-300 ease-out motion-reduce:transition-none ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      role="region"
      aria-label="Quick purchase actions"
    >
      <div className="max-w-xl mx-auto space-y-2">
        {/* Sticky Free Shipping Strip (Brand Color: Faint Orange #dbb489) */}
        <div
          className="w-full rounded-lg bg-[#dbb489] text-[#1f2421] px-3 py-1.5 flex items-center justify-start gap-1.5"
          role="note"
          aria-label="Free Shipping Above ₹499"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 shrink-0 text-[#1f2421]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2l2.1 1.4 2.5-.3 1.2 2.2 2.3 1-.2 2.5 1.5 2-.9 2.3.8 2.4-1.8 1.6-.3 2.5-2.4.5-1.6 1.9-2.4-.7-2.2 1.2-1.9-1.6-2.5.1-1-2.3-2.2-1.1.3-2.5L2 12l1.4-2.1-.3-2.5 2.2-1.2 1-2.3 2.5.2 2-1.5 2.3.9L12 2z" />
            <circle cx="9.6" cy="9.6" r="1.15" fill="#dbb489" />
            <circle cx="14.4" cy="14.4" r="1.15" fill="#dbb489" />
            <path d="M14.7 9.3l-5.4 5.4" stroke="#dbb489" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <span className="text-[11.5px] font-semibold tracking-[-0.01em] whitespace-nowrap">
            Free Shipping Above ₹499
          </span>
        </div>

        {/* Price + Action Buttons Row */}
        <div className="flex items-center gap-2.5">
          {/* Price Only */}
          <div className="shrink-0 pr-0.5">
            <span className="text-lg font-semibold text-[#1f2421] leading-none">
              ₹{lineTotal}
            </span>
          </div>

          {/* Smaller Outlined Add to Cart */}
          <button
            type="button"
            tabIndex={isVisible ? 0 : -1}
            onClick={() => onAddToCart(selectedVariant, qty)}
            className="min-h-[44px] px-3.5 py-2.5 rounded-xl border-[1.5px] border-[#4a6d52] bg-white active:bg-[#e4ebdb] text-[#4a6d52] text-xs font-semibold tracking-wide flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <span>Add to Cart</span>
          </button>

          {/* Prominent Filled Buy It Now */}
          <button
            type="button"
            tabIndex={isVisible ? 0 : -1}
            onClick={() => onBuyNow(selectedVariant, qty)}
            className="btn-shimmer flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#4a6d52] active:bg-[#3b5842] text-[#fbf9eb] text-[13px] font-semibold tracking-wide flex items-center justify-center cursor-pointer shadow-sm transition-colors"
          >
            <span>Buy It Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}

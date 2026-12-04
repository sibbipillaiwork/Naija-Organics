import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Truck, ShoppingBag, CheckCircle2, Lock, Tag } from 'lucide-react';
import { ACTIVE_OFFERS, BRAND_INFO, UPSELL_PRODUCT } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: sections/cart-drawer.liquid
 * Interactive AJAX slide-out cart drawer with:
 * - Dynamic Free Shipping Progress Bar (₹499 threshold)
 * - Quantity +/- & Remove item
 * - Quick Upsell Add-on (Sandal Wood & Turmeric Handmade Soap 100g)
 * - Live Subtotal & Checkout CTA
 */
export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onAddUpsell,
  onClearCart,
}) {
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState(null);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const matchedOffer = appliedCode
    ? ACTIVE_OFFERS.find((o) => o.code === appliedCode)
    : null;
  const discountAmount =
    matchedOffer && subtotal >= matchedOffer.minOrder
      ? matchedOffer.type === 'percent'
        ? Math.round((subtotal * matchedOffer.value) / 100)
        : Math.min(subtotal, matchedOffer.value)
      : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const threshold = BRAND_INFO.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / threshold) * 100));
  const hasFreeShipping = subtotal >= threshold;

  const upsellInCart = items.some((i) => i.sku === UPSELL_PRODUCT.sku);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    const found = ACTIVE_OFFERS.find((o) => o.code === cleaned);
    if (!found) {
      setPromoError('Invalid discount code. Try NAIJA10, PUREGIFT, or RITUAL150.');
      return;
    }
    if (subtotal < found.minOrder) {
      setPromoError(`Add ₹${found.minOrder - subtotal} more to use ${found.code}.`);
      return;
    }
    setAppliedCode(found.code);
    setPromoError('');
    setPromoInput('');
  };

  const handleCheckout = () => {
    setCheckoutDone(true);
    setTimeout(() => {
      onClearCart();
      setAppliedCode(null);
      setCheckoutDone(false);
      onClose();
    }, 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1f2421]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-[#fbf9eb] h-full shadow-2xl flex flex-col justify-between border-l border-[#eae2da]">
        {/* Header + Free Shipping Bar */}
        <div>
          <div className="px-5 py-4 border-b border-[#eae2da] flex items-center justify-between bg-white">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#4a6d52]" />
              <h2 className="font-editorial text-2xl text-[#1f2421]">
                Your Ritual Bag
              </h2>
              <span className="text-xs font-medium text-[#8d7c68]">
                ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart drawer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#1f2421] hover:bg-[#eae2da]/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Dynamic Free Shipping Progress Bar */}
          <div className="px-5 py-3.5 bg-[#e4ebdb]/75 border-b border-[#eae2da]">
            <div className="flex items-center gap-2 text-xs text-[#1f2421] mb-2">
              <Truck className="w-4 h-4 text-[#4a6d52] shrink-0" />
              {hasFreeShipping ? (
                <span className="font-medium text-[#4a6d52]">
                  You’ve unlocked <strong>Free Pan-India Shipping</strong>!
                </span>
              ) : (
                <span>
                  Add <strong>₹{remaining}</strong> more to unlock{' '}
                  <strong className="text-[#4a6d52]">Free Shipping (₹499+)</strong>
                </span>
              )}
            </div>
            <div className="w-full h-2 rounded-full bg-white overflow-hidden border border-[#eae2da]">
              <div
                className="h-full bg-[#4a6d52] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cart Items + Upsell */}
        <div className="flex-1 overflow-y-auto drawer-scroll px-5 py-4 space-y-4">
          {checkoutDone ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <CheckCircle2 className="w-12 h-12 text-[#4a6d52] mb-3" />
              <h3 className="font-editorial text-2xl text-[#1f2421]">
                Proceeding to Shopify Checkout
              </h3>
              <p className="text-xs text-[#525854] mt-2 leading-relaxed">
                Your certified organic selections have been prepared for secure UPI, Card, or NetBanking payment.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 px-4 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl text-[#1f2421]">Your bag is empty</h3>
              <p className="text-xs text-[#525854] max-w-xs mx-auto leading-relaxed">
                Explore our ECOCERT COSMOS Organic cleansers, conditioners, and handmade essential-oil soaps.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#4a6d52] text-white text-xs font-medium cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.sku}
                    className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#eae2da]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#fbf9eb]"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xs sm:text-sm font-medium text-[#1f2421] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-[#8d7c68] mt-0.5">{item.variantLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.sku)}
                          aria-label={`Remove ${item.title}`}
                          className="p-1 text-[#8d7c68] hover:text-[#1f2421] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-full border border-[#eae2da] bg-[#fbf9eb]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.sku, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="w-7 h-7 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium text-[#1f2421]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.sku, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-7 h-7 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-sm font-semibold text-[#1f2421]">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Quick Upsell Add-on: Handmade Soap 100g */}
              {!upsellInCart && (
                <div className="p-3.5 rounded-2xl bg-[#eae2da]/60 border border-[#8d7c68]/25">
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#4a6d52] font-semibold mb-2">
                    Complete Your Bath Ritual
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={UPSELL_PRODUCT.image}
                      alt={UPSELL_PRODUCT.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#1f2421] truncate">
                        {UPSELL_PRODUCT.title}
                      </p>
                      <p className="text-[11px] text-[#525854]">
                        {UPSELL_PRODUCT.variantLabel} • ₹{UPSELL_PRODUCT.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onAddUpsell}
                      className="px-3.5 py-2 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-[11px] font-medium transition-colors cursor-pointer shrink-0"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {items.length > 0 && !checkoutDone && (
          <div className="p-5 bg-white border-t border-[#eae2da] space-y-3.5">
            {/* Discount Code Input */}
            {appliedCode && discountAmount > 0 ? (
              <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#e4ebdb] text-xs text-[#1f2421]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#4a6d52]">
                  <Tag className="w-3.5 h-3.5" />
                  Code <strong>{appliedCode}</strong> applied (-₹{discountAmount})
                </span>
                <button
                  type="button"
                  onClick={() => setAppliedCode(null)}
                  className="text-[11px] font-medium text-[#8d7c68] hover:text-[#1f2421] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder="Enter discount code (e.g. NAIJA10)"
                    aria-label="Discount code"
                    className="flex-1 px-3.5 py-2 rounded-full bg-[#fbf9eb] border border-[#eae2da] text-xs text-[#1f2421] placeholder:text-[#8d7c68] focus:outline-none focus:border-[#4a6d52]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#eae2da] hover:bg-[#8d7c68] text-[#1f2421] hover:text-white text-xs font-medium transition-colors cursor-pointer shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-[#8d7c68] px-1">{promoError}</p>
                )}
              </form>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#525854]">
                <span>Shipping</span>
                <span>{hasFreeShipping ? 'FREE' : '₹49'}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-[#4a6d52] font-medium">
                  <span>Discount ({appliedCode})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-base font-semibold text-[#1f2421] pt-1 border-t border-[#eae2da]">
                <span>Subtotal</span>
                <span>₹{finalTotal}</span>
              </div>
              <p className="text-[10.5px] text-[#525854]">
                Inclusive of all taxes.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
              <Lock className="w-4 h-4" />
              <span>Proceed to Checkout — ₹{finalTotal}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

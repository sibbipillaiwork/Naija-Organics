import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Star, Check, ChevronDown } from 'lucide-react';
import { EcocertSeal } from './BrandAssets';

/**
 * Shopify OS 2.0 Mapping: templates/product.json (Quick-View / PDP Modal)
 * Includes variant selector, quantity selector, availability, and accordions
 * (Directions to Use, Full Ingredients, Shipping & Return Info).
 */
export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [variantIdx, setVariantIdx] = useState(product?.defaultVariantIndex || 0);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('ingredients');

  if (!product) return null;

  const activeVariant = product.variants[variantIdx] || product.variants[0];

  const accordions = [
    { id: 'ingredients', title: 'Full Botanical Ingredients', content: product.ingredients },
    { id: 'directions', title: 'Directions to Use', content: product.directions },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      content: 'Free Pan-India shipping on orders ₹499+. Small-batch dispatched within 24–48 hours from Ankola, Karnataka.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div
        className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto drawer-scroll rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#eae2da] flex items-center justify-center text-[#1f2421] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Panel */}
        <div className="md:col-span-6 bg-[#e4ebdb]/40 relative min-h-[280px]">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-[#fbf9eb]/95 border border-[#eae2da] rounded-xl px-3 py-2 flex items-center gap-2.5">
            <EcocertSeal className="w-9 h-9" tone="forest" />
            <span className="text-[11px] font-medium text-[#1f2421]">
              {product.organicPercent}
            </span>
          </div>
        </div>

        {/* Details Panel */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[10px] font-semibold uppercase tracking-wider">
                {product.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1f2421]">
                <Star className="w-3.5 h-3.5 fill-[#dbb489] text-[#dbb489]" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div>
              <h2 className="font-editorial text-3xl text-[#1f2421] leading-tight">
                {product.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#525854] mt-1">
                {product.subtitle}
              </p>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-semibold text-[#1f2421]">
                ₹{activeVariant.price}
              </span>
              <span className="text-xs text-[#4a6d52] font-medium">
                In Stock • Small-Batch Fresh
              </span>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2">
              {product.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e4ebdb]/75 text-[#4a6d52] text-[11px] font-medium"
                >
                  <Check className="w-3 h-3" />
                  {item}
                </span>
              ))}
            </div>

            {/* Variant Selector */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8d7c68] font-semibold mb-2">
                Select Size ({activeVariant.sku})
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant, idx) => (
                  <button
                    key={variant.sku}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      idx === variantIdx
                        ? 'bg-[#4a6d52] border-[#4a6d52] text-white'
                        : 'bg-white border-[#eae2da] text-[#1f2421] hover:border-[#8d7c68]'
                    }`}
                  >
                    {variant.label} — ₹{variant.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 pt-1">
              <div className="inline-flex items-center rounded-full border border-[#eae2da] bg-white px-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-10 flex items-center justify-center text-[#1f2421] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-10 flex items-center justify-center text-[#1f2421] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeVariant, qty);
                  onClose();
                }}
                className="flex-1 py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart — ₹{activeVariant.price * qty}</span>
              </button>
            </div>

            {/* Product Information Accordions */}
            <div className="pt-2 border-t border-[#eae2da] divide-y divide-[#eae2da]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-2.5">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="w-full flex items-center justify-between text-left text-xs font-semibold text-[#1f2421] cursor-pointer py-1"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8d7c68] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="text-xs text-[#525854] leading-relaxed pt-1.5 pb-1">
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

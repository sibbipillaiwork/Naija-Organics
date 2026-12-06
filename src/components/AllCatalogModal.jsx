import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import HomeProductCard from './HomeProductCard';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All (9)' },
  { id: 'hair-care', label: 'Hair Care' },
  { id: 'skin-care', label: 'Skin Care' },
  { id: 'body-care', label: 'Body Care' },
  { id: 'handmade-soaps', label: 'Handmade Soaps' },
];

/**
 * Full 9-SKU Catalog Modal triggered by "View all products →" CTA in Section 2.
 */
export default function AllCatalogModal({ isOpen, onClose, onAddToCart, onOpenProduct }) {
  const [filter, setFilter] = useState('all');

  if (!isOpen) return null;

  const visibleProducts =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="All Naija Organics Products"
    >
      <div className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl overflow-hidden">
        <div className="px-5 sm:px-7 py-4 bg-white border-b border-[#eae2da] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1f2421]">
              All Certified Organic Products
            </h2>
            <p className="text-xs text-[#525854]">
              9 small-batch ECOCERT COSMOS formulations crafted in Karnataka
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product catalog"
            className="w-10 h-10 rounded-full bg-[#fbf9eb] border border-[#eae2da] flex items-center justify-center text-[#1f2421] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="px-5 sm:px-7 py-3 border-b border-[#eae2da] flex items-center gap-2 overflow-x-auto drawer-scroll bg-[#fbf9eb]">
          {FILTER_OPTIONS.map((opt) => {
            const active = opt.id === filter;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#4a6d52] text-[#fbf9eb]'
                    : 'bg-white border border-[#eae2da] text-[#1f2421] hover:border-[#4a6d52]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto drawer-scroll p-5 sm:p-7">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visibleProducts.map((product) => (
              <HomeProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onOpenProduct={(prod) => {
                  onClose();
                  onOpenProduct(prod);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

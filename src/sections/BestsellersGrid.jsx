import React, { useMemo, useState } from 'react';
import { ShoppingBag, Star, Eye, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';

const FILTER_TABS = [
  { id: 'all', label: 'All Essentials' },
  { id: 'hair-care', label: 'Hair Care' },
  { id: 'skin-body', label: 'Skin & Body' },
  { id: 'handmade-soaps', label: 'Handmade Soaps' },
];

/**
 * Shopify OS 2.0 Mapping: sections/featured-collection.liquid
 * Pricing & Badge Rule:
 * - Single items NEVER display "Sale" badges or slashed compare-at prices.
 * - Badges on single SKUs are strictly "Bestseller" or "COSMOS Organic".
 */
function ProductCard({ product, onAddToCart, onOpenProduct }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(product.defaultVariantIndex || 0);
  const currentVariant = product.variants[selectedVariantIdx] || product.variants[0];

  const badgeClasses =
    product.badgeTone === 'forest'
      ? 'bg-[#4a6d52] text-[#fbf9eb]'
      : 'bg-[#8d7c68] text-[#fbf9eb]';

  return (
    <article className="group rounded-2xl bg-white border border-[#eae2da] hover:border-[#4a6d52]/40 transition-all duration-300 overflow-hidden flex flex-col shadow-[0_4px_18px_rgba(31,36,33,0.03)] hover:shadow-[0_14px_34px_rgba(31,36,33,0.07)]">
      {/* Product Image Area */}
      <div className="relative aspect-[4/4.2] bg-[#fbf9eb] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={`View details for ${product.title}`}
          className="block w-full h-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </button>

        {/* Approved Single-Item Tag Only: Bestseller or COSMOS Organic */}
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase ${badgeClasses}`}
        >
          {product.badge}
        </span>

        {/* Quick View Pill on Hover */}
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={`Quick view ${product.title}`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#fbf9eb]/95 text-[#1f2421] hover:bg-[#4a6d52] hover:text-white flex items-center justify-center shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 cursor-pointer"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#8d7c68] font-medium">
              {product.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1f2421]">
              <Star className="w-3.5 h-3.5 fill-[#dbb489] text-[#dbb489]" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#525854]">({product.reviewCount})</span>
            </span>
          </div>

          <h3 className="font-editorial text-xl text-[#1f2421] leading-snug">
            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="text-left hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              {product.title}
            </button>
          </h3>

          <p className="text-xs text-[#525854] mt-1 line-clamp-2 leading-relaxed">
            {product.subtitle}
          </p>

          {/* Variant Pills */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            {product.variants.map((variant, idx) => {
              const active = idx === selectedVariantIdx;
              return (
                <button
                  key={variant.sku}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#e4ebdb] border-[#4a6d52] text-[#1f2421]'
                      : 'bg-[#fbf9eb] border-[#eae2da] text-[#525854] hover:border-[#8d7c68]'
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Single Price + Add to Cart CTA */}
        <div className="pt-3 border-t border-[#eae2da] flex items-center justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-[#1f2421]">
              ₹{currentVariant.price}
            </p>
            <p className="text-[10px] text-[#525854]">Incl. of all taxes</p>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, currentVariant, 1)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-xs font-medium transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a6d52]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function BestsellersGrid({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onOpenProduct,
}) {
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === selectedCategory);

    if (sortBy === 'price-asc') {
      return base.sort((a, b) => a.variants[0].price - b.variants[0].price);
    }
    if (sortBy === 'price-desc') {
      return base.sort((a, b) => b.variants[0].price - a.variants[0].price);
    }
    if (sortBy === 'rating') {
      return base.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return base;
  }, [selectedCategory, sortBy]);

  return (
    <section id="bestsellers" className="py-14 sm:py-20 bg-[#fbf9eb]" aria-labelledby="bestsellers-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Collection Filter & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold mb-1.5">
              Certified Organic Bestsellers
            </p>
            <h2 id="bestsellers-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
              Pure Botanical Signatures
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter products by category">
              {FILTER_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#4a6d52] text-[#fbf9eb]'
                        : 'bg-[#eae2da]/60 text-[#1f2421] hover:bg-[#eae2da]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Sort Selector */}
            <div className="relative inline-flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#8d7c68] absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="pl-9 pr-8 py-2 rounded-full bg-white border border-[#eae2da] text-xs font-medium text-[#1f2421] focus:outline-none focus:border-[#4a6d52] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

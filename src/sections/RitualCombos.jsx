import React from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { COMBO_BUNDLES } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: sections/ritual-combos.liquid
 * Multi-product curated bundles in Rich Brown (#8d7c68) & Forest Green (#4a6d52).
 * Per pricing rules: "Save X% Combo" badges and compare-at bundle savings are reserved strictly for bundles.
 */
export default function RitualCombos({ onAddComboToCart }) {
  return (
    <section
      id="ritual-combos"
      className="py-16 sm:py-22 bg-[#fbf9eb]"
      aria-labelledby="rituals-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner Header */}
        <div className="rounded-[28px] bg-[#4a6d52] text-[#fbf9eb] p-7 sm:p-10 lg:p-12 mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_16px_44px_rgba(74,109,82,0.16)]">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 text-[#fbf9eb] text-[11px] font-medium tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#dbb489]" />
              <span>Curated Rituals & Value Combos</span>
            </div>
            <h2 id="rituals-heading" className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-tight text-white">
              Synergistic Botanical Routines — Built to Save
            </h2>
            <p className="text-xs sm:text-sm text-[#e4ebdb] leading-relaxed">
              Pair complementary COSMOS Organic cleansers, conditioners, and cold-processed soaps for full ritual results and exclusive multi-pack bundle savings.
            </p>
          </div>
          <div className="shrink-0 bg-[#8d7c68] text-[#fbf9eb] rounded-2xl px-5 py-4 border border-white/15 text-center lg:text-right">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#fbf9eb]/85">Bundle Privilege</p>
            <p className="font-editorial text-2xl sm:text-3xl text-white mt-0.5">Save up to 17%</p>
            <p className="text-[11px] text-[#fbf9eb]/90 mt-0.5">+ Free Pan-India Shipping</p>
          </div>
        </div>

        {/* Bundle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMBO_BUNDLES.map((bundle) => {
            const isForest = bundle.tone === 'forest';
            return (
              <article
                key={bundle.id}
                className={`rounded-2xl overflow-hidden border flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                  isForest
                    ? 'bg-[#e4ebdb]/65 border-[#4a6d52]/25'
                    : 'bg-[#eae2da]/75 border-[#8d7c68]/30'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#eae2da]">
                    <img
                      src={bundle.image}
                      alt={bundle.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide ${
                        isForest
                          ? 'bg-[#4a6d52] text-[#fbf9eb]'
                          : 'bg-[#8d7c68] text-[#fbf9eb]'
                      }`}
                    >
                      {bundle.savingsBadge}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <h3 className="font-editorial text-2xl text-[#1f2421] leading-snug">
                      {bundle.title}
                    </h3>
                    <p className="text-xs font-medium text-[#4a6d52]">
                      Includes: {bundle.includes}
                    </p>
                    <p className="text-xs text-[#525854] leading-relaxed">
                      {bundle.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[#1f2421]/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-[#1f2421]">₹{bundle.price}</span>
                      <span className="text-xs text-[#8d7c68] line-through">₹{bundle.compareAtPrice}</span>
                    </div>
                    <p className="text-[11px] font-medium text-[#4a6d52]">
                      You save ₹{bundle.savingsAmount}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddComboToCart(bundle)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                      isForest
                        ? 'bg-[#4a6d52] hover:bg-[#3b5842]'
                        : 'bg-[#8d7c68] hover:bg-[#736452]'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add Ritual</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

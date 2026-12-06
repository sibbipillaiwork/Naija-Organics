import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COMBO_KITS } from '../data/storeData';

/**
 * Section 9: Kits & Combos (Center-Stage Spotlight Carousel)
 * Displays active combo kit large in center flanked by softened prev/next previews.
 * Multi-pack savings pills (#dbb489 Faint Orange) and strikethrough MRP permitted strictly here.
 */
export default function RitualCombos({ onAddComboToCart }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevIdx = (activeIdx - 1 + COMBO_KITS.length) % COMBO_KITS.length;
  const nextIdx = (activeIdx + 1) % COMBO_KITS.length;

  const activeKit = COMBO_KITS[activeIdx];
  const prevKit = COMBO_KITS[prevIdx];
  const nextKit = COMBO_KITS[nextIdx];

  return (
    <section
      id="kits-combos"
      className="py-14 sm:py-18 bg-[#fbf9eb] overflow-hidden"
      aria-labelledby="kits-combos-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 id="kits-combos-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Kits & Combos
          </h2>
          <p className="text-xs sm:text-sm text-[#525854]">
            Curated organic routines with multi-pack bundle savings
          </p>
        </div>

        {/* Center-Focused Trio Spotlight Stage */}
        <div className="relative flex items-center justify-center gap-3 sm:gap-6">
          {/* Left Flanking Preview */}
          <button
            type="button"
            onClick={() => setActiveIdx(prevIdx)}
            aria-label={`Select ${prevKit.title}`}
            className="hidden md:block w-48 lg:w-64 rounded-2xl overflow-hidden bg-[#eae2da]/50 border border-[#eae2da] opacity-55 hover:opacity-80 scale-90 transition-all cursor-pointer shrink-0 text-left"
          >
            <img
              src={prevKit.image}
              alt={prevKit.title}
              className="w-full aspect-[4/4.2] object-cover"
            />
            <div className="p-3">
              <p className="text-xs font-semibold text-[#1f2421] truncate">{prevKit.title}</p>
              <p className="text-[11px] text-[#4a6d52] font-semibold">₹{prevKit.price}</p>
            </div>
          </button>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => setActiveIdx(prevIdx)}
            aria-label="Previous combo kit"
            className="w-10 h-10 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Active Center Kit */}
          <article className="w-full max-w-md rounded-3xl bg-white border border-[#eae2da] overflow-hidden shadow-[0_18px_46px_rgba(74,109,82,0.10)]">
            <div className="relative aspect-[4/3.8] bg-[#e4ebdb]">
              <img
                src={activeKit.image}
                alt={activeKit.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#dbb489] text-[#1f2421] text-[11px] font-semibold tracking-wide shadow-xs">
                {activeKit.savingsBadge}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-3 text-center">
              <div>
                <h3 className="font-sans text-base sm:text-lg font-semibold text-[#1f2421]">
                  {activeKit.title}
                </h3>
                <p className="text-[11px] font-medium text-[#4a6d52] mt-1">
                  {activeKit.includes}
                </p>
                <p className="text-xs text-[#525854] mt-1.5 leading-relaxed">
                  {activeKit.benefit}
                </p>
              </div>

              <div className="flex items-center justify-center gap-2.5 pt-1">
                <span className="text-xl font-semibold text-[#1f2421]">
                  ₹{activeKit.price}
                </span>
                <span className="text-sm text-[#8d7c68] line-through">
                  ₹{activeKit.compareAtPrice}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#dbb489] text-[#1f2421] text-[10.5px] font-semibold">
                  {activeKit.savingsBadge}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onAddComboToCart(activeKit)}
                className="w-full py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer shadow-xs"
              >
                Add Combo to Cart
              </button>
            </div>
          </article>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => setActiveIdx(nextIdx)}
            aria-label="Next combo kit"
            className="w-10 h-10 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Right Flanking Preview */}
          <button
            type="button"
            onClick={() => setActiveIdx(nextIdx)}
            aria-label={`Select ${nextKit.title}`}
            className="hidden md:block w-48 lg:w-64 rounded-2xl overflow-hidden bg-[#eae2da]/50 border border-[#eae2da] opacity-55 hover:opacity-80 scale-90 transition-all cursor-pointer shrink-0 text-left"
          >
            <img
              src={nextKit.image}
              alt={nextKit.title}
              className="w-full aspect-[4/4.2] object-cover"
            />
            <div className="p-3">
              <p className="text-xs font-semibold text-[#1f2421] truncate">{nextKit.title}</p>
              <p className="text-[11px] text-[#4a6d52] font-semibold">₹{nextKit.price}</p>
            </div>
          </button>
        </div>

        {/* Minimal Pagination Dots */}
        <div className="flex items-center justify-center gap-2" aria-label="Combo kit pagination">
          {COMBO_KITS.map((kit, idx) => (
            <button
              key={kit.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`View ${kit.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIdx ? 'w-6 bg-[#4a6d52]' : 'w-2 bg-[#8d7c68]/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

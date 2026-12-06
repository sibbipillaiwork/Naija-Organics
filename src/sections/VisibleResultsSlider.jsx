import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { PRODUCTS, VISIBLE_RESULTS_MILESTONES } from '../data/storeData';

/**
 * Section 7: Before & After Results Slider ("Visible Botanical Results")
 * Interactive milestone tabs + draggable/touch-friendly split comparison
 * + floating featured Naija Organics SKU card with quick "+ Add" action.
 */
export default function VisibleResultsSlider({ onAddToCart, onOpenProduct }) {
  const [milestoneIdx, setMilestoneIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef(null);

  const milestone = VISIBLE_RESULTS_MILESTONES[milestoneIdx];
  const featuredProduct = PRODUCTS.find((p) => p.id === milestone.featuredProductId) || PRODUCTS[0];

  const updatePosition = (clientX) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section
      className="py-14 sm:py-18 bg-[#fbf9eb]"
      aria-labelledby="visible-results-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center space-y-2">
          <h2 id="visible-results-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Visible Botanical Results
          </h2>
          <p className="text-xs sm:text-sm text-[#525854]">
            Drag the comparison handle to explore skin & hair transformation across milestones
          </p>
        </div>

        {/* Interactive Milestone Tabs */}
        <div
          className="flex items-center justify-center gap-2 flex-wrap"
          role="tablist"
          aria-label="Results timeline milestones"
        >
          {VISIBLE_RESULTS_MILESTONES.map((item, idx) => {
            const active = idx === milestoneIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMilestoneIdx(idx);
                  setSliderPos(52);
                }}
                className={`px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#4a6d52] text-[#fbf9eb]'
                    : 'bg-[#eae2da]/60 text-[#1f2421] hover:bg-[#eae2da]'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Split Comparison Stage */}
        <div
          ref={stageRef}
          onMouseDown={(e) => {
            setDragging(true);
            updatePosition(e.clientX);
          }}
          onMouseMove={(e) => {
            if (dragging) updatePosition(e.clientX);
          }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onTouchStart={(e) => updatePosition(e.touches[0].clientX)}
          onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
          className="relative w-full aspect-[4/4.3] sm:aspect-[16/9.5] rounded-3xl overflow-hidden border border-[#eae2da] bg-[#eae2da] select-none cursor-ew-resize shadow-[0_14px_40px_rgba(31,36,33,0.08)]"
        >
          {/* After Image (Full Base) */}
          <img
            src={milestone.afterImage}
            alt={`After ${milestone.tabLabel}`}
            draggable={false}
            className="w-full h-full object-cover"
          />

          {/* Before Image (Clipped Left Region) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={milestone.beforeImage}
              alt={`Before ${milestone.tabLabel}`}
              draggable={false}
              className="w-full h-full object-cover filter saturate-[0.88]"
            />
          </div>

          {/* Labels */}
          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1f2421]/75 text-[#fbf9eb] text-[10px] font-semibold tracking-widest uppercase">
            BEFORE
          </span>
          <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#4a6d52]/90 text-[#fbf9eb] text-[10px] font-semibold tracking-widest uppercase">
            AFTER
          </span>

          {/* Vertical Divider Line + < > Handle */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#fbf9eb] shadow-md pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#4a6d52] text-[#fbf9eb] border-2 border-[#fbf9eb] shadow-lg flex items-center justify-center gap-0.5">
              <ChevronLeft className="w-3.5 h-3.5" />
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Accessible Range Input Overlay for Keyboard Support */}
          <input
            type="range"
            min={8}
            max={92}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Adjust before and after comparison slider"
            className="sr-only"
          />

          {/* Docked Floating Mini Product Card */}
          <div
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            className="absolute bottom-3 left-3 right-3 sm:right-auto sm:w-80 rounded-2xl bg-[#fbf9eb]/95 backdrop-blur-md border border-[#eae2da] p-2.5 sm:p-3 flex items-center gap-3 shadow-lg cursor-default"
          >
            <button
              type="button"
              onClick={() => onOpenProduct(featuredProduct)}
              className="w-12 h-12 rounded-xl overflow-hidden shrink-0 cursor-pointer"
            >
              <img
                src={featuredProduct.image}
                alt={featuredProduct.title}
                className="w-full h-full object-cover"
              />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] font-semibold text-[#1f2421] truncate">
                {featuredProduct.title}
              </p>
              <p className="text-[11px] font-semibold text-[#4a6d52] mt-0.5">
                ₹{featuredProduct.price} <span className="font-normal text-[#8d7c68]">• {featuredProduct.volume}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onAddToCart(featuredProduct, featuredProduct.variants[0], 1)
              }
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Milestone Progress Note */}
        <div className="rounded-2xl bg-[#e4ebdb]/65 border border-[#eae2da] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-editorial text-xl text-[#1f2421]">{milestone.headline}</h3>
            <p className="text-xs text-[#525854] mt-0.5">{milestone.summary}</p>
          </div>
          <span className="text-xs font-semibold text-[#4a6d52] shrink-0">
            {milestone.stat}
          </span>
        </div>
      </div>
    </section>
  );
}

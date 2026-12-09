import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Block 2: "Why Skin Loves This" — Image-Heavy Interactive Botanical Gallery
 * - Desktop (lg+): 4-panel expanding photo deck; hovering/clicking a panel glides it open.
 * - Mobile (< lg): Edge-to-edge horizontal snap carousel (~84% width so ~10% of next image peeks)
 *   with clean indicator dots below and zero bottom thumbnails.
 */
export default function PdpWhySkinLoves({ product }) {
  const benefits = product?.visualBenefits || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileScrollerRef = useRef(null);
  const mobileCardRefs = useRef([]);

  useEffect(() => {
    setActiveIndex(0);
    if (mobileScrollerRef.current) {
      mobileScrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [product?.id]);

  const scrollMobileCardIntoView = useCallback((idx) => {
    const scroller = mobileScrollerRef.current;
    const card = mobileCardRefs.current[idx];
    if (!scroller || !card) return;
    scroller.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  if (!benefits.length) return null;

  const safeIndex = activeIndex < benefits.length ? activeIndex : 0;

  const selectIndex = (nextIndex) => {
    const wrapped = (nextIndex + benefits.length) % benefits.length;
    setActiveIndex(wrapped);
  };

  const handleMobileScroll = () => {
    const scroller = mobileScrollerRef.current;
    if (!scroller) return;
    const viewportCenter = scroller.scrollLeft + scroller.clientWidth / 2;

    let closestIdx = 0;
    let smallestDist = Infinity;
    mobileCardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  return (
    <section
      className="py-12 sm:py-16 bg-[#fbf9eb] border-t border-[#eae2da]/70"
      aria-labelledby="why-skin-loves-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <h2
          id="why-skin-loves-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
        >
          Why Skin Loves This
        </h2>

        {/* DESKTOP (1024px+): 4-Panel Expanding Image Deck */}
        <div
          className="hidden lg:flex items-stretch gap-3.5 h-[440px] xl:h-[470px]"
          role="tablist"
          aria-label="Skin benefit visual showcase"
        >
          {benefits.map((benefit, idx) => {
            const isActive = idx === safeIndex;

            return (
              <div
                key={benefit.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onMouseEnter={() => {
                  if (idx !== safeIndex) {
                    setActiveIndex(idx);
                  }
                }}
                onClick={() => selectIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectIndex(idx);
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    selectIndex(idx + 1);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    selectIndex(idx - 1);
                  }
                }}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer border transition-[flex-grow,border-color,box-shadow] duration-500 ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52] ${
                  isActive
                    ? 'flex-[2.45] border-[#4a6d52] shadow-[0_18px_40px_rgba(31,36,33,0.12)]'
                    : 'flex-[1] border-[#8d7c68]/30 shadow-[0_8px_22px_rgba(31,36,33,0.05)] hover:border-[#4a6d52]/60'
                }`}
              >
                {/* Full-Bleed Photo */}
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                {/* Bottom Gradient Scrim for Crisp Text Contrast */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
                    isActive
                      ? 'bg-gradient-to-t from-[#1f2421]/80 via-[#1f2421]/15 to-transparent'
                      : 'bg-gradient-to-t from-[#1f2421]/75 via-[#1f2421]/10 to-transparent opacity-90 group-hover:opacity-100'
                  }`}
                  aria-hidden="true"
                />

                {/* Minimal Bottom Caption */}
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      className={`font-editorial text-[#fbf9eb] leading-tight transition-all duration-300 ${
                        isActive ? 'text-2xl xl:text-[26px]' : 'text-lg line-clamp-2'
                      }`}
                    >
                      {benefit.title}
                    </h3>
                    {isActive && (
                      <p className="font-sans text-xs xl:text-sm text-[#eae2da] mt-1">
                        {benefit.subline}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET (< 1024px): Horizontal Carousel Revealing ~10% of Next Image */}
        <div className="lg:hidden space-y-4">
          <div
            ref={mobileScrollerRef}
            onScroll={handleMobileScroll}
            className="relative grid grid-flow-col auto-cols-[84%] sm:auto-cols-[68%] gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-3xl"
          >
            {benefits.map((benefit, idx) => (
              <article
                key={benefit.id}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                className="snap-start relative aspect-[4/4.5] sm:aspect-[4/3.8] rounded-3xl overflow-hidden bg-[#eae2da] shadow-[0_12px_28px_rgba(31,36,33,0.09)] select-none"
              >
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/82 via-[#1f2421]/12 to-[#1f2421]/15 pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute bottom-4 inset-x-4">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#fbf9eb] leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs text-[#eae2da] mt-0.5">
                    {benefit.subline}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Minimal Carousel Indicator Dots */}
          <div className="flex items-center justify-center gap-1.5">
            {benefits.map((benefit, idx) => (
              <button
                key={benefit.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  scrollMobileCardIntoView(idx);
                }}
                aria-label={`View ${benefit.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer motion-reduce:transition-none ${
                  idx === safeIndex ? 'w-6 bg-[#4a6d52]' : 'w-1.5 bg-[#8d7c68]/35'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

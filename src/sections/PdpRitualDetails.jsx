import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Shopify OS 2.0 Section Settings (`sections/product-ritual-steps.liquid` -> {% schema %})
 * Toggle `mobileAutoScroll` from `templates/product.json` (ProductDetailPage) or Theme Editor.
 */
export const PDP_RITUAL_SECTION_SETTINGS = {
  heading: 'How to Use',
  mobileAutoScroll: true,
  mobileAutoScrollIntervalMs: 3200,
};

export const PDP_RITUAL_LIQUID_SCHEMA = {
  name: 'How to Use',
  settings: [
    {
      type: 'text',
      id: 'heading',
      label: 'Section heading',
      default: 'How to Use',
    },
    {
      type: 'checkbox',
      id: 'mobile_auto_scroll',
      label: 'Auto-scroll steps on mobile',
      default: true,
    },
    {
      type: 'range',
      id: 'mobile_auto_scroll_speed',
      min: 2,
      max: 6,
      step: 1,
      unit: 's',
      label: 'Mobile auto-scroll interval',
      default: 3,
    },
  ],
};

/**
 * Block 4: "Ritual Details" — Minimal, Punchy Full-Bleed Visual Trio
 * Desktop (768px+): 3-column full-bleed interactive photography monoliths.
 * Mobile (<768px): Horizontal snap carousel with configurable auto-scroll via sectionSettings.
 */
export default function PdpRitualDetails({ product, sectionSettings }) {
  const settings = { ...PDP_RITUAL_SECTION_SETTINGS, ...sectionSettings };
  const steps = product?.ritualSteps || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const scrollerRef = useRef(null);
  const cardRefs = useRef([]);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [product?.id]);

  // Track mobile breakpoint reactively so DevTools responsive mode works immediately
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener?.('change', syncViewport);
    return () => mq.removeEventListener?.('change', syncViewport);
  }, []);

  const scrollCardIntoCenter = useCallback((idx) => {
    const scroller = scrollerRef.current;
    const card = cardRefs.current[idx];
    if (!scroller || !card) return;
    const targetLeft = card.offsetLeft - (scroller.clientWidth - card.clientWidth) / 2;
    scroller.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  // Mobile-only horizontal auto-scroll driven by sectionSettings.mobileAutoScroll
  useEffect(() => {
    if (
      !isMobileViewport ||
      !settings.mobileAutoScroll ||
      isUserPaused ||
      steps.length <= 1
    ) {
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const intervalMs = Math.max(1800, Number(settings.mobileAutoScrollIntervalMs) || 3200);
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % steps.length;
        scrollCardIntoCenter(next);
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [
    isMobileViewport,
    settings.mobileAutoScroll,
    isUserPaused,
    steps.length,
    settings.mobileAutoScrollIntervalMs,
    scrollCardIntoCenter,
  ]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  if (!steps.length) return null;

  const pauseTemporarilyForTouch = () => {
    setIsUserPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsUserPaused(false);
    }, 5000);
  };

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    if (isMobileViewport) {
      pauseTemporarilyForTouch();
      scrollCardIntoCenter(idx);
    }
  };

  const handleMobileScroll = () => {
    if (!isMobileViewport || !scrollerRef.current) return;
    const scroller = scrollerRef.current;
    const viewportCenter = scroller.scrollLeft + scroller.clientWidth / 2;

    let closestIdx = 0;
    let smallestDist = Infinity;
    cardRefs.current.forEach((card, idx) => {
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
      className="py-12 sm:py-16 bg-white"
      aria-labelledby="ritual-details-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <h2
          id="ritual-details-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center"
        >
          {settings.heading}
        </h2>

        <div
          ref={scrollerRef}
          onScroll={handleMobileScroll}
          onTouchStart={pauseTemporarilyForTouch}
          className="relative grid grid-flow-col auto-cols-[78%] sm:auto-cols-[54%] md:grid-flow-row md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory py-2 md:py-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0"
        >
          {steps.map((item, idx) => {
            const isActive = idx === activeIndex;

            return (
              <button
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleSelect(idx)}
                onMouseEnter={() => {
                  if (!isMobileViewport) {
                    setActiveIndex(idx);
                  }
                }}
                aria-pressed={isActive}
                className={`group snap-center relative aspect-[4/4.6] md:aspect-[4/4.8] rounded-3xl overflow-hidden text-left cursor-pointer transition-all duration-500 ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52] ${
                  isActive
                    ? 'shadow-[0_20px_42px_rgba(31,36,33,0.16)]'
                    : 'opacity-90 hover:opacity-100 shadow-[0_8px_22px_rgba(31,36,33,0.06)]'
                }`}
              >
                {/* Full-Bleed Photograph */}
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.caption}`}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    isActive ? 'scale-105' : 'group-hover:scale-105'
                  }`}
                />

                {/* Bottom Contrast Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/85 via-[#1f2421]/15 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Bottom Overlay Only: Accent Line + Title + Instruction */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <div
                    className={`h-0.5 rounded-full bg-[#dbb489] mb-2.5 transition-all duration-500 motion-reduce:transition-none ${
                      isActive ? 'w-12' : 'w-5 opacity-75 group-hover:w-10'
                    }`}
                    aria-hidden="true"
                  />
                  <h3 className="font-editorial text-3xl sm:text-[34px] text-[#fbf9eb] leading-none">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#eae2da] mt-1.5 tracking-wide">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile-Only Indicator Dots */}
        <div className="flex md:hidden items-center justify-center gap-1.5 pt-1">
          {steps.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => handleSelect(idx)}
              aria-label={`Go to step ${item.step}: ${item.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer motion-reduce:transition-none ${
                idx === activeIndex ? 'w-6 bg-[#4a6d52]' : 'w-1.5 bg-[#8d7c68]/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

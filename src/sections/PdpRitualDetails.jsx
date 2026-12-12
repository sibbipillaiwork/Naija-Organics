import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Shopify OS 2.0 Section Settings (`sections/product-how-its-made.liquid` -> {% schema %})
 * Pure image-only ingredient showcasing carousel — zero bottom text, captions, or dot bubbles.
 */
export const PDP_RITUAL_SECTION_SETTINGS = {
  heading: 'How It’s Made',
  autoScroll: true,
  autoScrollIntervalMs: 3600,
};

export const PDP_RITUAL_LIQUID_SCHEMA = {
  name: 'How It’s Made',
  max_blocks: 5,
  settings: [
    {
      type: 'text',
      id: 'heading',
      label: 'Section heading',
      default: 'How It’s Made',
    },
    {
      type: 'checkbox',
      id: 'auto_scroll',
      label: 'Auto-rotate ingredient carousel',
      default: true,
    },
    {
      type: 'range',
      id: 'auto_scroll_speed',
      min: 2,
      max: 7,
      step: 1,
      unit: 's',
      label: 'Rotation interval',
      default: 4,
    },
  ],
  blocks: [
    {
      type: 'ingredient_image',
      name: 'Ingredient Image',
      settings: [
        {
          type: 'image_picker',
          id: 'image',
          label: 'Image',
        },
      ],
    },
  ],
};

/**
 * Block 4: "How It’s Made" — Pure-Image Center-Stage Botanical Carousel
 * - Desktop & Mobile unified circular carousel: active botanical rises in a center
 *   spotlight frame while adjacent ingredients flank symmetrically on both sides.
 * - Supports touch swipe, flanking-card tap, desktop hover-pause + arrows, and auto-rotation
 *   without bottom captions, scrims, numbers, or indicator dot bubbles.
 */
export default function PdpRitualDetails({ product, sectionSettings }) {
  const settings = { ...PDP_RITUAL_SECTION_SETTINGS, ...sectionSettings };
  const rawImages =
    product?.craftImages ||
    (settings.images?.length ? settings.images : []) ||
    [];
  const images = rawImages.slice(0, 5);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  const touchStartRef = useRef({ x: 0, y: 0 });
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTemporarily = useCallback((durationMs = 5500) => {
    setIsTouchPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsTouchPaused(false);
    }, durationMs);
  }, []);

  const total = images.length;

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!settings.autoScroll || isHoverPaused || isTouchPaused || total <= 1) {
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const intervalMs = Math.max(2000, Number(settings.autoScrollIntervalMs) || 3600);
    const timer = setInterval(goNext, intervalMs);
    return () => clearInterval(timer);
  }, [
    settings.autoScroll,
    settings.autoScrollIntervalMs,
    isHoverPaused,
    isTouchPaused,
    total,
    goNext,
  ]);

  if (!total) return null;

  const handleTouchStart = (e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    pauseTemporarily();
  };

  const handleTouchEnd = (e) => {
    const touch = e.changedTouches?.[0];
    if (!touch || total <= 1) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
      pauseTemporarily();
    }
  };

  return (
    <section
      className="py-8 sm:py-10 lg:py-11 bg-white overflow-hidden"
      aria-labelledby="how-its-made-heading"
    >
      <div className="max-w-6xl mx-auto px-0 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <h2
          id="how-its-made-heading"
          className="font-editorial text-3xl sm:text-4xl text-[#1f2421] text-center px-4"
        >
          {settings.heading}
        </h2>

        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full pt-1 pb-4 sm:pt-2 sm:pb-5 select-none"
        >
          {/* Ambient Mint Botanical Frame Halo Anchoring Center Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 w-[66%] sm:w-[46%] md:w-[31%] aspect-[4/4.9] scale-[1.045] rounded-[28px] bg-[#e4ebdb]/55 border border-[#4a6d52]/10"
          />

          {/* Responsive Height Spacer Matching Center Card Dimensions */}
          <div
            aria-hidden="true"
            className="w-[66%] sm:w-[46%] md:w-[31%] aspect-[4/4.9] mx-auto invisible pointer-events-none"
          />

          {/* Circular Depth Track */}
          {images.map((item, idx) => {
            let rel = (idx - activeIndex + total) % total;
            if (rel > total / 2) rel -= total;

            const isCenter = rel === 0;
            const isLeft = rel === -1;
            const isRight = rel === 1;
            const isOuterLeft = rel === -2;
            const isOuterRight = rel === 2;
            const isVisibleFlank = isLeft || isRight;

            let positionClasses =
              '-translate-x-1/2 scale-75 opacity-0 pointer-events-none z-0';
            if (isCenter) {
              positionClasses =
                '-translate-x-1/2 translate-y-0 scale-100 opacity-100 z-30 shadow-[0_24px_52px_rgba(31,36,33,0.14)] ring-1 ring-[#4a6d52]/25';
            } else if (isLeft) {
              positionClasses =
                '-translate-x-[150%] translate-y-3 sm:translate-y-4 scale-[0.84] md:scale-[0.86] opacity-70 hover:opacity-95 z-20 shadow-[0_12px_28px_rgba(31,36,33,0.08)] ring-1 ring-[#eae2da]';
            } else if (isRight) {
              positionClasses =
                'translate-x-[50%] translate-y-3 sm:translate-y-4 scale-[0.84] md:scale-[0.86] opacity-70 hover:opacity-95 z-20 shadow-[0_12px_28px_rgba(31,36,33,0.08)] ring-1 ring-[#eae2da]';
            } else if (isOuterLeft && total >= 5) {
              positionClasses =
                '-translate-x-[235%] translate-y-5 scale-[0.72] opacity-0 pointer-events-none z-0';
            } else if (isOuterRight && total >= 5) {
              positionClasses =
                'translate-x-[135%] translate-y-5 scale-[0.72] opacity-0 pointer-events-none z-0';
            }

            return (
              <button
                key={item.id || item.src}
                type="button"
                onClick={() => {
                  if (!isCenter) {
                    setActiveIndex(idx);
                    pauseTemporarily();
                  }
                }}
                aria-label={item.alt || `Botanical ingredient ${idx + 1}`}
                aria-current={isCenter ? 'true' : undefined}
                tabIndex={isCenter || isVisibleFlank ? 0 : -1}
                className={`group absolute top-1 sm:top-2 left-1/2 w-[66%] sm:w-[46%] md:w-[31%] aspect-[4/4.9] rounded-3xl overflow-hidden bg-[#fbf9eb] transition-all duration-700 ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52] ${
                  isVisibleFlank ? 'cursor-pointer' : 'cursor-default'
                } ${positionClasses}`}
              >
                <img
                  src={item.src}
                  alt={item.alt || `Naija Organics botanical ingredient ${idx + 1}`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className={`w-full h-full object-cover pointer-events-none transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    isCenter ? 'scale-[1.02]' : 'group-hover:scale-105'
                  }`}
                />
              </button>
            );
          })}

          {/* Minimal Thin-Stroke Carousel Controls (Tablet/Desktop) */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  goPrev();
                  pauseTemporarily();
                }}
                aria-label="Previous botanical ingredient"
                className="hidden md:flex items-center justify-center absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/95 border border-[#eae2da] text-[#1f2421] shadow-[0_8px_22px_rgba(31,36,33,0.08)] hover:border-[#4a6d52] hover:text-[#4a6d52] hover:scale-105 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52]"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => {
                  goNext();
                  pauseTemporarily();
                }}
                aria-label="Next botanical ingredient"
                className="hidden md:flex items-center justify-center absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/95 border border-[#eae2da] text-[#1f2421] shadow-[0_8px_22px_rgba(31,36,33,0.08)] hover:border-[#4a6d52] hover:text-[#4a6d52] hover:scale-105 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a6d52]"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

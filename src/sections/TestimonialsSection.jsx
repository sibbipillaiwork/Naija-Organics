import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import { HOME_TESTIMONIALS, PRODUCTS } from '../data/storeData';

/**
 * Section 10: Customer Testimonials ("Trusted Across Every Routine")
 * - Desktop (1024px+): 3-column grid
 * - Mobile (<1024px): Auto-scrolling horizontal carousel without pagination dots & zero overflow
 */
export default function TestimonialsSection({ onOpenProduct }) {
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1023px)').matches : false
  );
  const [isPaused, setIsPaused] = useState(false);
  const scrollerRef = useRef(null);
  const cardRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const pauseTimerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const updateViewport = () => setIsMobileViewport(mq.matches);
    updateViewport();
    mq.addEventListener('change', updateViewport);
    return () => mq.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => () => {
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
  }, []);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 5000);
  }, []);

  const scrollCardIntoView = useCallback((idx) => {
    const scroller = scrollerRef.current;
    const card = cardRefs.current[idx];
    if (!scroller || !card) return;
    scroller.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    if (!isMobileViewport || isPaused || HOME_TESTIMONIALS.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      const nextIdx = (activeIndexRef.current + 1) % HOME_TESTIMONIALS.length;
      activeIndexRef.current = nextIdx;
      scrollCardIntoView(nextIdx);
    }, 3200);

    return () => clearInterval(interval);
  }, [isMobileViewport, isPaused, scrollCardIntoView]);

  const handleMobileScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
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

    activeIndexRef.current = closestIdx;
  };

  return (
    <section
      id="customer-testimonials"
      className="py-8 sm:py-10 lg:py-11 bg-white border-t border-[#eae2da]"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2
            id="testimonials-heading"
            className="font-editorial text-3xl sm:text-4xl text-[#1f2421]"
          >
            Trusted Across Every Routine
          </h2>
          <p className="text-xs sm:text-sm text-[#8d7c68]">
            Real feedback from everyday botanical routines
          </p>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleMobileScroll}
          onTouchStart={pauseTemporarily}
          onMouseEnter={() => isMobileViewport && setIsPaused(true)}
          onMouseLeave={() => isMobileViewport && setIsPaused(false)}
          className="relative grid grid-flow-col auto-cols-[84%] sm:auto-cols-[54%] lg:grid-flow-row lg:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar rounded-2xl lg:rounded-none py-1 lg:py-0"
        >
          {HOME_TESTIMONIALS.map((item, idx) => {
            const linkedProduct = PRODUCTS.find((p) => p.id === item.productId);
            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`snap-start rounded-2xl p-5 sm:p-6 border border-[#8d7c68]/25 flex flex-col justify-between gap-4 shadow-[0_6px_20px_rgba(31,36,33,0.03)] ${
                  idx % 2 === 0 ? 'bg-[#fbf9eb]' : 'bg-[#eae2da]/45'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-[#dbb489] text-[#dbb489]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (linkedProduct && onOpenProduct) {
                          onOpenProduct(linkedProduct);
                        }
                      }}
                      className="px-2.5 py-1 rounded-full bg-[#e4ebdb] text-[#4a6d52] hover:bg-[#4a6d52] hover:text-[#fbf9eb] text-[10.5px] font-semibold transition-colors cursor-pointer truncate max-w-[205px]"
                    >
                      {item.skuLabel}
                    </button>
                  </div>

                  <p className="font-sans text-xs sm:text-[13px] text-[#1f2421] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#8d7c68]/20 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#1f2421]">
                      {item.name}{' '}
                      <span className="font-normal text-[#8d7c68]">• {item.city}</span>
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#4a6d52] shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.trustNote}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

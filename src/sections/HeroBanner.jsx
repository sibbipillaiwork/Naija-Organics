import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/storeData';
import { EcocertSeal } from '../components/BrandAssets';

/**
 * Section 1: Hero Banner Slider
 * Full-bleed edge-to-edge on mobile (4:5 aspect) and desktop (wide 16:9 editorial banner).
 * Pauses auto-scroll on hover and touch/swipe.
 */
export default function HeroBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || paused) return undefined;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const onTouchStart = (e) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 36) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    }
    touchStartX.current = null;
    setTimeout(() => setPaused(false), 3000);
  };

  const slide = HERO_SLIDES[index];

  const handleCtaClick = (anchor) => {
    const target = document.querySelector(anchor);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative w-full overflow-hidden border-b border-[#eae2da]"
      aria-label="Featured botanical collections"
    >
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/7.2] max-h-[620px]">
        {/* Background Slide Image */}
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.headline}
          className="w-full h-full object-cover object-center transition-opacity duration-500"
        />

        {/* Subtle Editorial Scrim for Crisp Text Contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/78 via-[#1f2421]/30 to-transparent lg:bg-gradient-to-r lg:from-[#1f2421]/75 lg:via-[#1f2421]/35 lg:to-transparent"
          aria-hidden="true"
        />

        {/* Editorial Content Overlay */}
        <div className="absolute inset-0 flex items-end lg:items-center">
          <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pb-12 sm:pb-14 lg:pb-0">
            <div className="max-w-xl space-y-3.5 sm:space-y-4 text-[#fbf9eb]">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#fbf9eb]/92 text-[#4a6d52] shadow-xs">
                <EcocertSeal className="w-6 h-6 shrink-0" tone="forest" />
                <span className="text-[10.5px] sm:text-xs font-semibold tracking-wide">
                  {slide.eyebrow}
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[56px] leading-[1.08] text-white">
                {slide.headline}
              </h1>

              <p className="text-xs sm:text-sm text-[#fbf9eb]/90 leading-relaxed max-w-md">
                {slide.subcopy}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleCtaClick(slide.targetAnchor)}
                  className="px-7 py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer shadow-md"
                >
                  {slide.ctaLabel}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Thin-Stroke Left/Right Carousel Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#fbf9eb]/80 hover:bg-[#fbf9eb] text-[#1f2421] items-center justify-center transition-colors cursor-pointer shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#fbf9eb]/80 hover:bg-[#fbf9eb] text-[#1f2421] items-center justify-center transition-colors cursor-pointer shadow-sm"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
        </button>

        {/* Minimal Circular Pagination Bubbles */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2"
          aria-label="Hero slide pagination"
        >
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === index ? 'w-6 bg-[#fbf9eb]' : 'w-2 bg-[#fbf9eb]/50 hover:bg-[#fbf9eb]/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

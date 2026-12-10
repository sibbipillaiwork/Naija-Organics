import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { BRAND_STORY_MILESTONES } from '../data/storeData';

/**
 * Section 12: Brand Story ("Where Nature Meets Nurture") — Scroll-Driven Scrollytelling
 * - Real-time section scroll progress animates the vertical Forest Green timeline spine,
 *   parallax image drift, and cross-fading sticky visual stage on desktop (`lg:sticky lg:top-24`).
 * - Progressive IntersectionObserver reveals each chapter smoothly as you scroll on desktop & mobile.
 */
export default function BrandStorySection({ onExploreStory }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedSteps, setRevealedSteps] = useState(() =>
    BRAND_STORY_MILESTONES.map((_, i) => i === 0)
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionRef = useRef(null);
  const milestoneRefs = useRef([]);

  // Live GPU-smooth scroll progress & parallax calculation (respects reduced motion)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setScrollProgress(1);
      setRevealedSteps(BRAND_STORY_MILESTONES.map(() => true));
      return undefined;
    }

    let rafId = null;
    const measureScroll = () => {
      rafId = null;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const totalTravel = Math.max(1, rect.height - viewportH * 0.45);
      const traveled = viewportH * 0.65 - rect.top;
      const pct = Math.max(0, Math.min(1, traveled / totalTravel));
      setScrollProgress(pct);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(measureScroll);
    };

    measureScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll-activated active chapter & progressive reveal observer
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-story-idx'));
          if (Number.isNaN(idx)) return;
          if (entry.isIntersecting) {
            setActiveIndex(idx);
            setRevealedSteps((prev) =>
              prev[idx] ? prev : prev.map((v, i) => (i === idx ? true : v))
            );
          }
        });
      },
      {
        rootMargin: '-28% 0px -36% 0px',
        threshold: 0.2,
      }
    );

    milestoneRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeMilestone = BRAND_STORY_MILESTONES[activeIndex] || BRAND_STORY_MILESTONES[0];
  const spinePercent = Math.round(scrollProgress * 100);
  const parallaxShiftY = Math.round((scrollProgress - 0.5) * -22);

  return (
    <section
      ref={sectionRef}
      id="brand-story"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#e4ebdb]/65 via-[#fbf9eb] to-[#e4ebdb]/50 border-t border-[#eae2da]"
      aria-labelledby="brand-story-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-12">
        {/* Editorial Intro Header */}
        <div className="max-w-2xl space-y-2.5">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#4a6d52] font-semibold">
            <span className="w-6 h-[1.5px] bg-[#4a6d52]" aria-hidden="true" />
            <span>Our Story • Crafted With Patience</span>
          </p>
          <h2
            id="brand-story-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[46px] text-[#1f2421] leading-[1.08]"
          >
            Where Nature Meets Nurture
          </h2>
          <p className="text-xs sm:text-sm text-[#525854] leading-relaxed max-w-xl">
            Derived from Sanskrit meaning “authentic”, Naija blends organic Indian botanicals with unhurried small-batch integrity.
          </p>
        </div>

        {/* Scrollytelling Grid: Left Sticky Visual (Desktop) + Right Animated Timeline Spine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* DESKTOP STICKY VISUAL STAGE (crossfades smoothly with active scroll chapter) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative rounded-3xl overflow-hidden border border-[#8d7c68]/25 bg-[#eae2da] aspect-[4/4.7] shadow-[0_20px_48px_rgba(31,36,33,0.10)]">
              {BRAND_STORY_MILESTONES.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      transform: `translate3d(0, ${parallaxShiftY}px, 0) scale(${
                        isCurrent ? 1.04 : 1.09
                      })`,
                    }}
                    className={`absolute inset-0 w-full h-[112%] -top-[6%] object-cover transition-all duration-700 ease-out motion-reduce:transition-none ${
                      isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Legibility Scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1f2421]/78 via-[#1f2421]/10 to-[#1f2421]/15 pointer-events-none"
                aria-hidden="true"
              />

              {/* Top Chapter Counter Pill */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fbf9eb]/95 text-[#4a6d52] text-[11px] font-semibold shadow-sm">
                  <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeMilestone.tag}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#1f2421]/65 backdrop-blur-md text-[#fbf9eb] text-[11px] font-semibold">
                  {activeMilestone.step} / 0{BRAND_STORY_MILESTONES.length}
                </span>
              </div>

              {/* Bottom Caption + Live Scroll Bar */}
              <div className="absolute bottom-5 inset-x-5 space-y-2.5">
                <p className="font-editorial text-2xl text-[#fbf9eb] leading-snug">
                  {activeMilestone.title}
                </p>
                <p className="text-xs text-[#eae2da]">{activeMilestone.caption}</p>
              </div>

              <div
                className="absolute bottom-0 inset-x-0 h-1 bg-[#fbf9eb]/25"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-[#dbb489] transition-[width] duration-150 ease-out motion-reduce:transition-none"
                  style={{ width: `${Math.max(12, spinePercent)}%` }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT SCROLL TIMELINE RAIL & CHAPTERS */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9">
            {/* Background Vertical Spine Track */}
            <div
              className="absolute left-2.5 sm:left-3 top-2 bottom-20 w-[2px] rounded-full bg-[#eae2da]"
              aria-hidden="true"
            >
              {/* Animated Scroll-Driven Fill */}
              <div
                className="w-full rounded-full bg-[#4a6d52] transition-[height] duration-150 ease-out motion-reduce:transition-none"
                style={{ height: `${spinePercent}%` }}
              />
            </div>

            <div className="space-y-8 lg:space-y-14">
              {BRAND_STORY_MILESTONES.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isRevealed = revealedSteps[idx] || isActive;

                return (
                  <article
                    key={item.id}
                    ref={(el) => {
                      milestoneRefs.current[idx] = el;
                    }}
                    data-story-idx={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative py-2 lg:min-h-[210px] flex flex-col justify-center cursor-pointer transition-all duration-700 ease-out motion-reduce:transition-none ${
                      isRevealed
                        ? isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-60 hover:opacity-90 translate-y-0'
                        : 'opacity-25 translate-y-5'
                    }`}
                  >
                    {/* Animated Spine Milestone Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-9 top-3 flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all duration-500 ${
                        isActive
                          ? 'bg-[#4a6d52] border-[#dbb489] text-[#fbf9eb] scale-110 shadow-md'
                          : isRevealed
                            ? 'bg-[#e4ebdb] border-[#4a6d52] text-[#4a6d52]'
                            : 'bg-[#fbf9eb] border-[#eae2da] text-[#8d7c68]'
                      }`}
                    >
                      <span className="text-[9.5px] font-bold">{idx + 1}</span>
                    </span>

                    {/* Mobile-Only Scroll-Reveal Visual Frame per Chapter */}
                    <div className="lg:hidden mb-4 rounded-2xl overflow-hidden aspect-[16/10] bg-[#eae2da] shadow-[0_10px_24px_rgba(31,36,33,0.08)]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className={`w-full h-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                          isActive ? 'scale-[1.03]' : 'scale-100'
                        }`}
                      />
                    </div>

                    {/* Clean Unboxed Editorial Narrative */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-editorial text-2xl sm:text-3xl leading-none transition-colors duration-300 ${
                            isActive ? 'text-[#4a6d52]' : 'text-[#8d7c68]'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span
                          className={`h-[1.5px] rounded-full transition-all duration-500 ${
                            isActive ? 'w-10 bg-[#dbb489]' : 'w-4 bg-[#8d7c68]/40'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#8d7c68]">
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#525854] leading-relaxed max-w-xl">
                        {item.body}
                      </p>
                    </div>
                  </article>
                );
              })}

              {/* CTA at the Foot of the Scrolling Spine */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onExploreStory}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs sm:text-sm font-medium transition-colors cursor-pointer shadow-sm"
                >
                  <span>Explore Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

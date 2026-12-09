import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Link2, Monitor, Smartphone, X } from 'lucide-react';
import { HERO_SLIDES } from '../data/storeData';

/**
 * Shopify OS 2.0 Section Schema (`sections/hero-slider.liquid` -> {% schema %})
 * Each slide block provides separate `desktop_image` & `mobile_image` pickers plus `redirect_url`.
 */
export const HERO_BANNER_LIQUID_SCHEMA = {
  name: 'Hero Banner',
  max_blocks: 6,
  settings: [
    {
      type: 'checkbox',
      id: 'auto_rotate',
      label: 'Auto-rotate slides',
      default: true,
    },
    {
      type: 'range',
      id: 'change_slides_speed',
      min: 3,
      max: 9,
      step: 1,
      unit: 's',
      label: 'Change slides every',
      default: 5,
    },
  ],
  blocks: [
    {
      type: 'slide',
      name: 'Banner Slide',
      settings: [
        {
          type: 'image_picker',
          id: 'desktop_image',
          label: 'Desktop Image',
        },
        {
          type: 'image_picker',
          id: 'mobile_image',
          label: 'Mobile Image',
        },
        {
          type: 'url',
          id: 'redirect_url',
          label: 'Banner Redirect Link',
        },
        {
          type: 'text',
          id: 'alt',
          label: 'Image Alt Text',
          default: 'Naija ORGANICS featured banner',
        },
      ],
    },
  ],
};

/**
 * Section 1: Responsive Hero Image Banner
 * Renders dedicated Desktop & Mobile images per slide wrapped in a configurable redirect URL.
 */
export default function HeroBanner({ slides = HERO_SLIDES }) {
  const safeSlides = slides.length > 0 ? slides : HERO_SLIDES;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const safeIndex = index < safeSlides.length ? index : 0;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || paused || safeSlides.length <= 1) return undefined;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % safeSlides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, safeSlides.length]);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % safeSlides.length);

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

  const slide = safeSlides[safeIndex];
  const desktopSrc = slide.desktopImage || slide.mobileImage || '/images/hero-botanical.jpg';
  const mobileSrc = slide.mobileImage || slide.desktopImage || '/images/hero-botanical.jpg';
  const redirectUrl = (slide.redirectUrl || '#bestsellers').trim();
  const isExternal = /^https?:\/\//i.test(redirectUrl);

  const handleBannerClick = (e) => {
    if (!redirectUrl) {
      e.preventDefault();
      return;
    }
    if (redirectUrl.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(redirectUrl);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative w-full bg-white lg:pt-5 lg:pb-6 overflow-hidden"
      aria-label="Hero Banner"
    >
      {/* DESKTOP (1024px+): Rounded Dedicated Desktop Image Card + Dots Below */}
      <div className="hidden lg:block max-w-7xl mx-auto px-6 lg:px-8">
        <div className="group relative rounded-3xl overflow-hidden border border-[#eae2da] bg-[#eae2da]/40 aspect-[16/6.1] max-h-[470px] w-full shadow-[0_12px_32px_rgba(31,36,33,0.05)]">
          <a
            href={redirectUrl}
            onClick={handleBannerClick}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={slide.alt || 'Open featured hero collection'}
            className="block w-full h-full cursor-pointer"
          >
            <img
              key={`${slide.id}-desktop`}
              src={desktopSrc}
              alt={slide.alt || 'Naija ORGANICS hero banner'}
              className="w-full h-full object-cover object-center"
            />
          </a>

          {safeSlides.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#1f2421] border border-[#eae2da] flex items-center justify-center transition-all cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#1f2421] border border-[#eae2da] flex items-center justify-center transition-all cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </>
          )}
        </div>

        {safeSlides.length > 1 && (
          <div
            className="mt-3.5 flex items-center justify-center gap-2"
            aria-label="Hero slide pagination"
          >
            {safeSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer motion-reduce:transition-none ${
                  idx === safeIndex ? 'w-6 bg-[#4a6d52]' : 'w-2 bg-[#8d7c68]/35 hover:bg-[#8d7c68]/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* MOBILE & TABLET (< 1024px): Dedicated Mobile Image Banner + Dots */}
      <div className="lg:hidden">
        <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] bg-[#eae2da]/40 overflow-hidden">
          <a
            href={redirectUrl}
            onClick={handleBannerClick}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={slide.alt || 'Open featured hero collection'}
            className="block absolute inset-0 w-full h-full cursor-pointer"
          >
            <img
              key={`${slide.id}-mobile`}
              src={mobileSrc}
              alt={slide.alt || 'Naija ORGANICS mobile hero banner'}
              className="w-full h-full object-cover object-center"
            />
          </a>

          {safeSlides.length > 1 && (
            <div
              className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2"
              aria-label="Hero slide pagination"
            >
              {safeSlides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex ? 'w-6 bg-[#fbf9eb]' : 'w-2 bg-[#fbf9eb]/55'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Prototype Hero Banner Settings Modal (simulates Shopify Theme Editor block uploads):
 * Upload custom Desktop Image + Mobile Image + configure Redirect URL per slide.
 */
export function HeroBannerSettingsModal({
  isOpen,
  onClose,
  slides,
  onUpdateSlide,
}) {
  const [selectedSlideIdx, setSelectedSlideIdx] = useState(0);

  if (!isOpen) return null;

  const activeSlide = slides[selectedSlideIdx] || slides[0];

  const handleFileUpload = (field, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateSlide(activeSlide.id, { [field]: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Hero Banner Section Settings"
    >
      <div className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto drawer-scroll rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl p-5 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#4a6d52] font-semibold">
              Shopify Section Settings
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] mt-0.5">
              Hero Banner Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close hero banner settings"
            className="w-9 h-9 rounded-full bg-white border border-[#eae2da] flex items-center justify-center text-[#1f2421] hover:bg-[#eae2da]/50 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSlideIdx(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                idx === selectedSlideIdx
                  ? 'bg-[#4a6d52] text-[#fbf9eb]'
                  : 'bg-white border border-[#eae2da] text-[#1f2421] hover:border-[#4a6d52]'
              }`}
            >
              Slide {idx + 1}
            </button>
          ))}
        </div>

        {/* Desktop Image Upload + Mobile Image Upload */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Desktop Image Field */}
          <div className="rounded-2xl bg-white border border-[#eae2da] p-3.5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1f2421]">
              <Monitor className="w-4 h-4 text-[#4a6d52]" />
              <span>Desktop Image</span>
            </div>

            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#eae2da]/50 border border-[#eae2da]">
              <img
                src={activeSlide.desktopImage}
                alt="Desktop banner preview"
                className="w-full h-full object-cover"
              />
            </div>

            <label className="w-full py-2 px-3 rounded-xl bg-[#e4ebdb] hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
              <ImagePlus className="w-3.5 h-3.5" />
              <span>Upload Desktop Image</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleFileUpload('desktopImage', e.target.files?.[0])}
              />
            </label>
          </div>

          {/* Mobile Image Field */}
          <div className="rounded-2xl bg-white border border-[#eae2da] p-3.5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1f2421]">
              <Smartphone className="w-4 h-4 text-[#4a6d52]" />
              <span>Mobile Image</span>
            </div>

            <div className="aspect-[4/4.2] max-h-36 mx-auto rounded-xl overflow-hidden bg-[#eae2da]/50 border border-[#eae2da]">
              <img
                src={activeSlide.mobileImage}
                alt="Mobile banner preview"
                className="w-full h-full object-cover"
              />
            </div>

            <label className="w-full py-2 px-3 rounded-xl bg-[#e4ebdb] hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
              <ImagePlus className="w-3.5 h-3.5" />
              <span>Upload Mobile Image</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleFileUpload('mobileImage', e.target.files?.[0])}
              />
            </label>
          </div>
        </div>

        {/* Redirect Link Field */}
        <div className="rounded-2xl bg-white border border-[#eae2da] p-4 space-y-2">
          <label
            htmlFor="hero-redirect-url"
            className="flex items-center gap-2 text-xs font-semibold text-[#1f2421]"
          >
            <Link2 className="w-4 h-4 text-[#4a6d52]" />
            <span>Redirect URL / Target Link</span>
          </label>
          <input
            id="hero-redirect-url"
            type="text"
            value={activeSlide.redirectUrl || ''}
            onChange={(e) =>
              onUpdateSlide(activeSlide.id, { redirectUrl: e.target.value })
            }
            placeholder="#bestsellers, /collections/skin-care, or https://..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#fbf9eb] border border-[#eae2da] focus:border-[#4a6d52] text-xs sm:text-sm text-[#1f2421] focus:outline-none"
          />
          <p className="text-[11px] text-[#8d7c68]">
            Clicking the desktop or mobile banner image redirects shoppers to this destination.
          </p>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

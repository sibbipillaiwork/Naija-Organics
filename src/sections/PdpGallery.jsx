import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X, Check, ShieldCheck, Leaf } from 'lucide-react';
import { EcocertSeal } from '../components/BrandAssets';

/**
 * Block 1 Left: Product Media Gallery (55% Desktop / Top Fold Mobile)
 * Clean 1:1 square frame on #e4ebdb / #eae2da with subtle ECOCERT COSMOS-Organic corner mark,
 * thumbnail strip, swipe support, and zoom lightbox.
 */
export default function PdpGallery({ product, activeSlideIndex, onChangeSlide }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);
  const slides = product.gallery;
  const activeSlide = slides[activeSlideIndex] || slides[0];

  const handlePrev = () => {
    onChangeSlide((activeSlideIndex - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    onChangeSlide((activeSlideIndex + 1) % slides.length);
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 36) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="lg:sticky lg:top-[88px]">
      <div className="flex flex-col-reverse md:flex-row gap-3">
        {/* Thumbnail Strip */}
        <div
          className="flex md:flex-col gap-2.5 overflow-x-auto md:overflow-visible pb-1 md:pb-0 md:w-[76px] shrink-0"
          role="tablist"
          aria-label="Product media thumbnails"
        >
          {slides.map((slide, idx) => {
            const active = idx === activeSlideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View ${slide.label}`}
                onClick={() => onChangeSlide(idx)}
                className={`relative w-16 h-16 md:w-[76px] md:h-[76px] rounded-xl overflow-hidden border transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'border-[#4a6d52] ring-2 ring-[#4a6d52]/25'
                    : 'border-[#8d7c68]/30 opacity-80 hover:opacity-100'
                }`}
              >
                {slide.type === 'certCard' ? (
                  <div className="w-full h-full bg-[#e4ebdb] flex flex-col items-center justify-center p-1 text-center">
                    <EcocertSeal className="w-8 h-8" tone="forest" />
                    <span className="text-[8.5px] font-semibold uppercase tracking-wider text-[#4a6d52] mt-0.5 leading-tight">
                      COSMOS
                    </span>
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.label}
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Image Viewport (1:1) */}
        <div className="flex-1">
          <div
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="relative aspect-square w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#e4ebdb]/60 border border-[#8d7c68]/30 shadow-[0_14px_40px_rgba(31,36,33,0.06)] select-none"
          >
            {activeSlide.type === 'certCard' ? (
              <div className="w-full h-full bg-gradient-to-br from-[#fbf9eb] via-[#e4ebdb] to-[#eae2da] p-4 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[10px] font-semibold uppercase tracking-[0.16em]">
                      Certified Purity
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] mt-3 leading-tight">
                      ECOCERT COSMOS-Organic Standard
                    </h3>
                  </div>
                  <EcocertSeal className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" tone="forest" />
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 my-4">
                  <div className="rounded-2xl bg-white border border-[#8d7c68]/25 p-3 sm:p-4 text-center">
                    <p className="font-editorial text-2xl sm:text-3xl text-[#4a6d52]">
                      {product.organicStats.totalOrganic}
                    </p>
                    <p className="text-[10.5px] text-[#525854] leading-tight mt-1">
                      Total Organic Farming
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#8d7c68]/25 p-3 sm:p-4 text-center">
                    <p className="font-editorial text-2xl sm:text-3xl text-[#4a6d52]">
                      {product.organicStats.plantOrganic}
                    </p>
                    <p className="text-[10.5px] text-[#525854] leading-tight mt-1">
                      Organic Plant Origin
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#8d7c68]/25 p-3 sm:p-4 text-center">
                    <p className="font-editorial text-2xl sm:text-3xl text-[#4a6d52]">
                      {product.organicStats.naturalOrigin}
                    </p>
                    <p className="text-[10.5px] text-[#525854] leading-tight mt-1">
                      Total Natural Origin
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-[#1f2421] bg-white rounded-2xl p-4 border border-[#8d7c68]/25">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#4a6d52] shrink-0" />
                    <span>Zero Sulphates (SLS/SLES), Parabens, or Silicones</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#4a6d52] shrink-0" />
                    <span>100% Vegan, Cruelty-Free & Biodegradable Formula</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#4a6d52] shrink-0" />
                    <span>Small-Batch Crafted in Ankola, Karnataka</span>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="w-full h-full object-cover object-center transition-opacity duration-300"
                />

                {/* Top-Left Certification / Botanical Corner Mark */}
                {product.isEcocertCertified ? (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf9eb]/92 backdrop-blur-xs border border-[#8d7c68]/25 shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4a6d52]" />
                    <span className="text-[10px] font-semibold tracking-wide text-[#4a6d52] uppercase">
                      ECOCERT COSMOS-Organic
                    </span>
                  </div>
                ) : (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf9eb]/92 backdrop-blur-xs border border-[#8d7c68]/25 shadow-xs">
                    <Leaf className="w-3.5 h-3.5 text-[#4a6d52]" />
                    <span className="text-[10px] font-semibold tracking-wide text-[#4a6d52] uppercase">
                      {product.badge || 'Small-Batch Botanical'}
                    </span>
                  </div>
                )}

                {/* Zoom Trigger */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Zoom product image"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#fbf9eb]/92 hover:bg-white text-[#1f2421] border border-[#8d7c68]/25 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Carousel Controls */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product image"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#fbf9eb]/85 hover:bg-white text-[#1f2421] border border-[#eae2da] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#fbf9eb]/85 hover:bg-white text-[#1f2421] border border-[#eae2da] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {lightboxOpen && activeSlide.type === 'image' && (
        <div
          className="fixed inset-0 z-50 bg-[#1f2421]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product view"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#fbf9eb] text-[#1f2421] flex items-center justify-center shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={activeSlide.src}
            alt={activeSlide.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}

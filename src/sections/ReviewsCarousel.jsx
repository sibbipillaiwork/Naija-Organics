import React, { useState } from 'react';
import { Star, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { REVIEWS } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: sections/testimonials.liquid
 * Verified Amazon Buyer & Verified Buyer reviews carousel with concern tags.
 */
export default function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <section
      className="py-14 sm:py-20 bg-[#e4ebdb]/55 border-t border-[#eae2da]"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#4a6d52] font-semibold mb-1.5">
              Community Trust
            </p>
            <h2 id="reviews-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
              Loved Across India & Amazon
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="w-10 h-10 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] text-[#1f2421] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((review, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={review.id}
                className={`rounded-2xl p-5 sm:p-6 bg-[#fbf9eb] border transition-all duration-200 flex flex-col justify-between gap-4 ${
                  isHighlighted
                    ? 'border-[#4a6d52] shadow-[0_12px_28px_rgba(74,109,82,0.10)]'
                    : 'border-[#eae2da]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-[#dbb489] text-[#dbb489]"
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-[10px] font-medium">
                      {review.concern}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#1f2421] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#eae2da]">
                  <p className="text-xs font-semibold text-[#1f2421]">
                    {review.name} <span className="font-normal text-[#525854]">• {review.location}</span>
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#4a6d52] font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{review.badge}</span>
                  </div>
                  <p className="text-[10.5px] text-[#8d7c68] mt-1 truncate">
                    {review.product}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

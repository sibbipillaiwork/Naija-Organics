import React, { useMemo, useState } from 'react';
import { Star, ShieldCheck, Camera } from 'lucide-react';
import { PDP_REVIEWS, RATING_BREAKDOWN } from '../data/pdpData';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: '5-star', label: '5 ★' },
  { id: 'photos', label: 'With Photos' },
  { id: 'amazon', label: 'Amazon Verified' },
];

/**
 * Shopify OS 2.0 Mapping: sections/product-reviews.liquid (#reviews)
 * Synced Amazon + Store reviews with rating summary bar, filter pills, and photo tags.
 */
export default function PdpReviews({ product }) {
  const [filter, setFilter] = useState('all');

  const filteredReviews = useMemo(() => {
    if (filter === '5-star') return PDP_REVIEWS.filter((r) => r.rating === 5);
    if (filter === 'photos') return PDP_REVIEWS.filter((r) => r.hasPhoto);
    if (filter === 'amazon') return PDP_REVIEWS.filter((r) => r.source === 'amazon');
    return PDP_REVIEWS;
  }, [filter]);

  return (
    <section
      id="reviews"
      className="py-14 sm:py-18 bg-[#e4ebdb]/45 border-y border-[#eae2da]"
      aria-labelledby="pdp-reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Rating Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#fbf9eb] rounded-3xl border border-[#eae2da] p-6 sm:p-8">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#4a6d52] font-semibold">
              Customer & Amazon Reviews
            </p>
            <h2 id="pdp-reviews-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
              Trusted by {product.reviewCount} Verified Rituals
            </h2>
            <div className="flex items-center gap-3 pt-1">
              <span className="font-editorial text-5xl text-[#4a6d52] leading-none">
                {product.rating}
              </span>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#dbb489] text-[#dbb489]"
                    />
                  ))}
                </div>
                <p className="text-xs text-[#525854] mt-1">
                  {product.amazonCount} Amazon Verified • {product.storeCount} Store Verified
                </p>
              </div>
            </div>
          </div>

          {/* Rating Summary Bars */}
          <div className="lg:col-span-7 space-y-2">
            {RATING_BREAKDOWN.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-9 font-medium text-[#1f2421] shrink-0">{row.stars} ★</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#eae2da] overflow-hidden">
                  <div
                    className="h-full bg-[#4a6d52] rounded-full"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[#525854] shrink-0">{row.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter customer reviews">
            {REVIEW_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#4a6d52] text-[#fbf9eb]'
                      : 'bg-white text-[#1f2421] border border-[#eae2da] hover:border-[#4a6d52]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#525854]">
            Showing {filteredReviews.length} of {PDP_REVIEWS.length} featured reviews
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl bg-[#fbf9eb] border border-[#eae2da] p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#dbb489] text-[#dbb489]"
                      />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-[10px] font-medium">
                    {review.skinNote}
                  </span>
                </div>

                <h3 className="font-editorial text-xl text-[#1f2421] leading-snug">
                  {review.title}
                </h3>

                <p className="text-xs text-[#525854] leading-relaxed">
                  “{review.quote}”
                </p>

                {review.hasPhoto && review.photoSrc && (
                  <div className="pt-1 flex items-center gap-2.5">
                    <img
                      src={review.photoSrc}
                      alt={`Customer photo by ${review.name}`}
                      loading="lazy"
                      className="w-14 h-14 rounded-xl object-cover border border-[#eae2da]"
                    />
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#8d7c68] font-medium">
                      <Camera className="w-3.5 h-3.5" />
                      Customer Photo
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#eae2da] flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#1f2421]">
                    {review.name} <span className="font-normal text-[#525854]">• {review.location}</span>
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] text-[#4a6d52] font-medium mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{review.badge}</span>
                  </p>
                </div>
                <span className="text-[10.5px] text-[#8d7c68]">{review.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

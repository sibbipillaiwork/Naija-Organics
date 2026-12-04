import React, { useMemo, useState } from 'react';
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PDP_REVIEWS, RATING_BREAKDOWN } from '../data/pdpData';

const SORT_OPTIONS = [
  { id: 'recent', label: 'Most Recent' },
  { id: 'highest', label: 'Highest Rating' },
  { id: 'lowest', label: 'Lowest Rating' },
  { id: 'pictures', label: 'Only Pictures' },
  { id: 'helpful', label: 'Most Helpful' },
];

const PAGE_SIZE = 4;

/**
 * Shopify OS 2.0 Mapping: sections/apps.liquid (Judge.me App Block: #judgeme_product_reviews)
 * Structured and styled to match Judge.me's native Review Widget DOM & UX
 * (.jdgm-rev-widg, 3-col header + clickable histogram + Write a review drawer +
 * customer media gallery + sort dropdown + Verified badge + Helpful votes + pagination).
 */
export default function PdpReviews({ product }) {
  const [reviews, setReviews] = useState(PDP_REVIEWS);
  const [selectedStar, setSelectedStar] = useState(null);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(1);

  const [writeOpen, setWriteOpen] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formName, setFormName] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formBody, setFormBody] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [votes, setVotes] = useState({});
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const galleryPhotos = useMemo(
    () => reviews.filter((r) => r.hasPhoto && r.photoSrc),
    [reviews]
  );

  const processedReviews = useMemo(() => {
    let list = [...reviews];

    if (selectedStar !== null) {
      list = list.filter((r) => r.rating === selectedStar);
    }
    if (onlyVerified) {
      list = list.filter((r) => r.badge.toLowerCase().includes('verified'));
    }
    if (sortBy === 'pictures') {
      list = list.filter((r) => r.hasPhoto);
    }

    if (sortBy === 'highest') {
      list.sort((a, b) => b.rating - a.rating || b.isoDate.localeCompare(a.isoDate));
    } else if (sortBy === 'lowest') {
      list.sort((a, b) => a.rating - b.rating || b.isoDate.localeCompare(a.isoDate));
    } else if (sortBy === 'helpful') {
      list.sort((a, b) => b.helpfulYes - a.helpfulYes);
    } else {
      list.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
    }

    return list;
  }, [reviews, selectedStar, onlyVerified, sortBy]);

  const totalPages = Math.max(1, Math.ceil(processedReviews.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedReviews = processedReviews.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleVote = (reviewId, dir) => {
    setVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === dir ? null : dir,
    }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!formName.trim() || !formBody.trim()) return;

    const cleanName = formName.trim();
    const initials = cleanName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

    const newRev = {
      id: `pdp-rev-${Date.now()}`,
      name: cleanName,
      initials: initials || 'NO',
      location: 'India',
      badge: 'Verified Buyer',
      source: 'store',
      rating: formRating,
      hasPhoto: false,
      date: 'Just now',
      isoDate: '2026-12-04',
      helpfulYes: 0,
      helpfulNo: 0,
      title: formTitle.trim() || 'Pure organic cleanse',
      quote: formBody.trim(),
    };

    setReviews((prev) => [newRev, ...prev]);
    setFormName('');
    setFormTitle('');
    setFormBody('');
    setFormRating(5);
    setWriteOpen(false);
    setSubmittedNotice(true);
    setPage(1);
    setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <section
      id="reviews"
      className="py-12 sm:py-16 bg-[#e4ebdb]/40 border-y border-[#eae2da]"
      aria-labelledby="jdgm-reviews-heading"
    >
      <div
        id="judgeme_product_reviews"
        className="jdgm-widget jdgm-review-widget max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="jdgm-rev-widg rounded-3xl bg-[#fbf9eb] border border-[#eae2da] p-5 sm:p-8 lg:p-10 shadow-[0_6px_26px_rgba(31,36,33,0.03)] space-y-7">
          {/* Judge.me Widget Title */}
          <div className="pb-5 border-b border-[#eae2da]">
            <h2
              id="jdgm-reviews-heading"
              className="jdgm-rev-widg__title font-editorial text-3xl sm:text-4xl text-[#1f2421]"
            >
              Customer Reviews
            </h2>
          </div>

          {/* Judge.me 3-Column Summary Header */}
          <div className="jdgm-rev-widg__summary grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Column 1: Average Rating */}
            <div className="lg:col-span-4 lg:border-r lg:border-[#eae2da] lg:pr-6 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="jdgm-rev-widg__summary-stars inline-flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="jdgm-star w-4 h-4 fill-[#dbb489] text-[#dbb489]"
                    />
                  ))}
                </span>
                <span className="text-sm font-semibold text-[#1f2421]">
                  {product.rating} out of 5
                </span>
              </div>
              <p className="jdgm-rev-widg__summary-text text-xs text-[#525854]">
                Based on {product.reviewCount} reviews
              </p>
            </div>

            {/* Column 2: Interactive Star Histogram */}
            <div className="jdgm-histogram lg:col-span-5 lg:border-r lg:border-[#eae2da] lg:pr-6 space-y-1.5">
              {RATING_BREAKDOWN.map((row) => {
                const isSelected = selectedStar === row.stars;
                return (
                  <button
                    key={row.stars}
                    type="button"
                    onClick={() => {
                      setSelectedStar(isSelected ? null : row.stars);
                      setPage(1);
                    }}
                    aria-pressed={isSelected}
                    className={`w-full flex items-center gap-2.5 text-xs py-0.5 px-1.5 rounded-lg transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#e4ebdb]' : 'hover:bg-[#eae2da]/45'
                    }`}
                  >
                    <span className="inline-flex items-center gap-0.5 w-14 shrink-0 text-left font-medium text-[#1f2421]">
                      <span>{row.stars}</span>
                      <Star className="w-3 h-3 fill-[#dbb489] text-[#dbb489]" />
                    </span>
                    <div className="jdgm-histogram__bar flex-1 h-2.5 rounded-full bg-[#eae2da] overflow-hidden">
                      <div
                        className="jdgm-histogram__bar-content h-full bg-[#4a6d52] rounded-full transition-all"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-[11px] text-[#525854] shrink-0">
                      ({row.count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Column 3: Write a Review Action */}
            <div className="lg:col-span-3 flex flex-col items-stretch sm:items-start lg:items-end justify-center gap-2">
              <button
                type="button"
                onClick={() => setWriteOpen((o) => !o)}
                className="jdgm-write-rev-link w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-semibold tracking-wide transition-colors cursor-pointer text-center shadow-xs"
              >
                {writeOpen ? 'Cancel review' : 'Write a review'}
              </button>
              {selectedStar !== null && (
                <button
                  type="button"
                  onClick={() => setSelectedStar(null)}
                  className="text-[11px] font-medium text-[#4a6d52] underline cursor-pointer"
                >
                  Clear {selectedStar}★ filter
                </button>
              )}
            </div>
          </div>

          {/* Confirmation Banner */}
          {submittedNotice && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#e4ebdb] text-xs font-medium text-[#1f2421] border border-[#4a6d52]/25">
              <CheckCircle2 className="w-4 h-4 text-[#4a6d52] shrink-0" />
              <span>Thank you! Your review has been posted to the Judge.me feed.</span>
            </div>
          )}

          {/* Judge.me Inline Write-a-Review Form */}
          {writeOpen && (
            <form
              onSubmit={handleSubmitReview}
              className="jdgm-form rounded-2xl bg-white border border-[#eae2da] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-2xl text-[#1f2421]">
                  Write a review
                </h3>
                <span className="text-[11px] text-[#8d7c68]">
                  Powered by Judge.me
                </span>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1f2421] mb-1.5">
                  Rating
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setFormRating(starVal)}
                      aria-label={`Rate ${starVal} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          starVal <= formRating
                            ? 'fill-[#dbb489] text-[#dbb489]'
                            : 'text-[#eae2da]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="jdgm-name" className="block text-xs font-medium text-[#1f2421] mb-1">
                  Your Name
                </label>
                <input
                  id="jdgm-name"
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                />
              </div>

              <div>
                <label htmlFor="jdgm-title" className="block text-xs font-medium text-[#1f2421] mb-1">
                  Review Title
                </label>
                <input
                  id="jdgm-title"
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Give your review a title"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                />
              </div>

              <div>
                <label htmlFor="jdgm-body" className="block text-xs font-medium text-[#1f2421] mb-1">
                  Review
                </label>
                <textarea
                  id="jdgm-body"
                  rows={3}
                  required
                  value={formBody}
                  onChange={(e) => setFormBody(e.target.value)}
                  placeholder="Share how your skin felt after using Oudh & Green Tea Organic Body Wash"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#fbf9eb] border border-[#eae2da] text-xs text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#4a6d52] hover:bg-[#3b5842] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  Submit Review
                </button>
              </div>
            </form>
          )}

          {/* Judge.me Customer Photos Strip */}
          {galleryPhotos.length > 0 && (
            <div className="jdgm-gallery pt-1 space-y-2.5">
              <p className="text-xs font-semibold text-[#1f2421]">
                Customer photos ({galleryPhotos.length})
              </p>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 drawer-scroll">
                {galleryPhotos.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxPhoto(item)}
                    aria-label={`View customer photo from ${item.name}`}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-[#eae2da] hover:border-[#4a6d52] shrink-0 cursor-pointer transition-colors"
                  >
                    <img
                      src={item.photoSrc}
                      alt={`Review photo by ${item.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Judge.me Sub-Header Controls: Filter Pills + Native Sort Dropdown */}
          <div className="jdgm-rev-widg__sort-header pt-4 border-t border-[#eae2da] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOnlyVerified((v) => !v);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  onlyVerified
                    ? 'bg-[#4a6d52] border-[#4a6d52] text-[#fbf9eb]'
                    : 'bg-white border-[#eae2da] text-[#1f2421] hover:border-[#4a6d52]'
                }`}
              >
                Verified Only
              </button>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <label htmlFor="jdgm-sort" className="text-xs text-[#525854]">
                Sort:
              </label>
              <select
                id="jdgm-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="jdgm-sort-dropdown px-3.5 py-1.5 rounded-xl bg-white border border-[#eae2da] text-xs font-medium text-[#1f2421] focus:outline-none focus:border-[#4a6d52] cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Judge.me Review List (.jdgm-rev rows) */}
          <div className="jdgm-rev-widg__reviews divide-y divide-[#eae2da]">
            {pagedReviews.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#1f2421]">
                  No reviews match the selected filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStar(null);
                    setOnlyVerified(false);
                    setSortBy('recent');
                  }}
                  className="text-xs font-semibold text-[#4a6d52] underline cursor-pointer"
                >
                  Reset all review filters
                </button>
              </div>
            ) : (
              pagedReviews.map((review) => {
                const userVote = votes[review.id];
                const yesCount = review.helpfulYes + (userVote === 'up' ? 1 : 0);
                const noCount = review.helpfulNo + (userVote === 'down' ? 1 : 0);

                return (
                  <article key={review.id} className="jdgm-rev py-6 first:pt-2 space-y-3">
                    {/* Stars & Date */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-3.5 h-3.5 ${
                              idx < review.rating
                                ? 'fill-[#dbb489] text-[#dbb489]'
                                : 'text-[#eae2da]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="jdgm-rev__timestamp text-[11px] text-[#8d7c68]">
                        {review.date}
                      </span>
                    </div>

                    {/* Author Row with Initials Avatar + Verified Pill */}
                    <div className="flex items-center gap-2.5">
                      <span className="jdgm-rev__icon w-8 h-8 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-[11px] font-semibold flex items-center justify-center shrink-0">
                        {review.initials}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="jdgm-rev__author text-xs font-semibold text-[#1f2421]">
                          {review.name}
                        </span>
                        <span className="jdgm-rev__buyer-badge px-2 py-0.5 rounded-md bg-[#4a6d52] text-[#fbf9eb] text-[10px] font-medium">
                          {review.badge}
                        </span>
                        <span className="text-[11px] text-[#8d7c68]">
                          {review.location}
                        </span>
                      </div>
                    </div>

                    {/* Title & Body */}
                    <div className="space-y-1.5 pl-0 sm:pl-[42px]">
                      <h3 className="jdgm-rev__title font-editorial text-xl text-[#1f2421] leading-snug">
                        {review.title}
                      </h3>
                      <p className="jdgm-rev__body text-xs sm:text-[13px] text-[#525854] leading-relaxed">
                        {review.quote}
                      </p>

                      {review.hasPhoto && review.photoSrc && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setLightboxPhoto(review)}
                            className="rounded-xl overflow-hidden border border-[#eae2da] hover:border-[#4a6d52] w-16 h-16 cursor-pointer transition-colors"
                          >
                            <img
                              src={review.photoSrc}
                              alt={`Photo attached by ${review.name}`}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        </div>
                      )}

                      {/* Helpful Thumbs Up / Down */}
                      <div className="pt-2 flex items-center justify-end gap-3 text-[11px] text-[#8d7c68]">
                        <span>Was this review helpful?</span>
                        <button
                          type="button"
                          onClick={() => handleVote(review.id, 'up')}
                          aria-pressed={userVote === 'up'}
                          className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
                            userVote === 'up' ? 'text-[#4a6d52] font-semibold' : 'hover:text-[#1f2421]'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{yesCount}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVote(review.id, 'down')}
                          aria-pressed={userVote === 'down'}
                          className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
                            userVote === 'down' ? 'text-[#1f2421] font-semibold' : 'hover:text-[#1f2421]'
                          }`}
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                          <span>{noCount}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Judge.me Pagination */}
          {totalPages > 1 && (
            <div className="jdgm-paginate pt-4 border-t border-[#eae2da] flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous review page"
                className="w-8 h-8 rounded-lg border border-[#eae2da] flex items-center justify-center text-[#1f2421] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const active = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#4a6d52] text-[#fbf9eb]'
                        : 'border border-[#eae2da] text-[#1f2421] hover:border-[#4a6d52]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next review page"
                className="w-8 h-8 rounded-lg border border-[#eae2da] flex items-center justify-center text-[#1f2421] disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Customer Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#1f2421]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Customer review photo"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-3xl bg-[#fbf9eb] border border-[#eae2da] overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 text-[#1f2421] flex items-center justify-center shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxPhoto.photoSrc}
              alt={lightboxPhoto.title}
              className="w-full max-h-[60vh] object-cover"
            />
            <div className="p-5 space-y-1.5">
              <p className="text-xs font-semibold text-[#1f2421]">
                {lightboxPhoto.name} • <span className="text-[#4a6d52]">{lightboxPhoto.badge}</span>
              </p>
              <p className="font-editorial text-xl text-[#1f2421]">{lightboxPhoto.title}</p>
              <p className="text-xs text-[#525854] leading-relaxed">{lightboxPhoto.quote}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

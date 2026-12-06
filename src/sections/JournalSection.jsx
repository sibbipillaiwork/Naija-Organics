import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/storeData';

/**
 * Section 10: From Our Journal (Blogs Section)
 * - 3-column grid on desktop; smooth swipeable row on mobile
 * - Includes clean modal reader when clicking "Read More →" or "Read All Articles →"
 */
export default function JournalSection() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section
      id="journal"
      className="py-14 sm:py-18 bg-[#fbf9eb] border-t border-[#eae2da]"
      aria-labelledby="journal-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="sm:text-left text-center flex-1">
            <h2 id="journal-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
              From Our Journal
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveArticle(JOURNAL_ARTICLES[0])}
            className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4a6d52] hover:underline cursor-pointer"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Desktop Grid / Smooth Mobile Swipe Row */}
        <div className="grid grid-flow-col auto-cols-[80%] sm:auto-cols-[54%] lg:grid-flow-row lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 drawer-scroll -mx-4 px-4 sm:mx-0 sm:px-0">
          {JOURNAL_ARTICLES.map((post, idx) => (
            <article
              key={post.id}
              className={`snap-start rounded-2xl overflow-hidden border border-[#eae2da] flex flex-col justify-between ${
                idx % 2 === 0 ? 'bg-[#e4ebdb]/65' : 'bg-[#eae2da]/65'
              }`}
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#eae2da]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#fbf9eb] border border-[#eae2da] text-[#4a6d52] font-medium">
                      {post.category}
                    </span>
                    <span className="text-[#8d7c68] font-medium">{post.readTime}</span>
                  </div>

                  <h3 className="font-editorial text-xl sm:text-2xl text-[#1f2421] leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-[#525854] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveArticle(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a6d52] hover:text-[#3b5842] cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs"
            onClick={() => setActiveArticle(null)}
          />
          <article className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto drawer-scroll rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#eae2da] flex items-center justify-center text-[#1f2421] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full aspect-[16/9] object-cover"
            />

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#e4ebdb] text-[#4a6d52] font-medium">
                  {activeArticle.category}
                </span>
                <span className="text-[#8d7c68]">{activeArticle.readTime}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1f2421] leading-tight">
                {activeArticle.title}
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-[#525854] leading-[1.8]">
                {activeArticle.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

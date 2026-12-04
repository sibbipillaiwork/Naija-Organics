import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: sections/announcement-bar.liquid
 * Schema blocks: announcement (text, link)
 */
export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return undefined;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  return (
    <div
      className="bg-[#4a6d52] text-[#fbf9eb] text-[11px] sm:text-xs font-medium tracking-wide border-b border-[#3b5842]"
      role="region"
      aria-label="Store announcements"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous announcement"
          className="p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#fbf9eb]"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <p className="text-center truncate px-2 leading-tight">
          {ANNOUNCEMENTS[index]}
        </p>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next announcement"
          className="p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#fbf9eb]"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: sections/announcement-bar.liquid
 * Ultra-slim Forest Green (#4a6d52) trust ticker with smooth slow-fading rotation.
 * Tucks away smoothly on scroll.
 */
export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return undefined;

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
        setVisible(true);
      }, 350);
    }, 4800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`bg-[#4a6d52] text-[#fbf9eb] overflow-hidden transition-all duration-300 ${
        scrolled ? 'h-0 opacity-0 border-b-0' : 'h-8 opacity-100 border-b border-[#3b5842]'
      }`}
      role="region"
      aria-label="Store trust announcements"
    >
      <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-center">
        <p
          className={`text-[11px] sm:text-xs font-normal tracking-wide text-center truncate transition-opacity duration-300 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {ANNOUNCEMENTS[index]}
        </p>
      </div>
    </div>
  );
}

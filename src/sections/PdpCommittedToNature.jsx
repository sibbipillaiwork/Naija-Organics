import React from 'react';

const COMMITMENTS = [
  {
    id: 'dermatologically-tested',
    title: 'Dermatologically Tested',
    note: 'Gentle & patch-tested',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
        <path
          d="M24 9C24 9 16.5 18 16.5 23.2C16.5 27.4 19.8 30.5 24 30.5C28.2 30.5 31.5 27.4 31.5 23.2C31.5 18 24 9 24 9Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M21.5 23.8C23.8 23.8 26 21.5 26.4 18.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 36H13V43H9V36Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path
          d="M13 37.2H20.5C22.5 37.2 23.8 38.4 23.8 39.7C23.8 41 22.5 41.8 20.5 41.8H17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M13 42.5H28.5C31 42.5 35.5 39.2 38.5 36C39.6 34.8 38.5 33.2 36.8 33.7L26.5 37.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'clear-formulation',
    title: 'Clear Formulation',
    note: 'Full INCI transparency',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
        <polygon points="18,16 24,19.5 24,26.5 18,30 12,26.5 12,19.5" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <polygon points="32,24 38,27.5 38,34.5 32,38 26,34.5 26,27.5" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <line x1="24" y1="26.5" x2="26" y2="27.5" stroke="currentColor" strokeWidth="1.65" />
        <line x1="18" y1="16" x2="18" y2="10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="18" cy="8.5" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <line x1="38" y1="27.5" x2="42.5" y2="25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="44" cy="24" r="1.6" stroke="currentColor" strokeWidth="1.4" />
        <line x1="32" y1="38" x2="32" y2="42.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="32" cy="44" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'sustainable',
    title: 'Sustainable Craft',
    note: 'Recyclable amber pack',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M10.5 21.5A14 14 0 0 1 35 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <polyline points="35.5,11 35.5,15.5 31,15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M37.5 26.5A14 14 0 0 1 13 33" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <polyline points="12.5,37 12.5,32.5 17,32.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M24 15.5C28.8 18.8 30.4 24.8 28.6 30.8C26.9 32.9 25.2 33.8 24 34.2C22.8 33.8 21.1 32.9 19.4 30.8C17.6 24.8 19.2 18.8 24 15.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="24" y1="19" x2="24" y2="35.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'made-in-india',
    title: 'Made in India',
    note: 'Ankola, Karnataka',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
        <path
          d="M22.5 7L26 9L25 12.5L27.5 16L33.5 18.5L38.5 16.5L41 19.2L37.5 23.5L35 22.8L31.5 26.2L27.5 28.8L25.5 34L22.5 41L20 44L17.5 39L15 32.5L11 27.5L8 24L10.5 20.5L15.5 19.8L18 14.5L20.5 10.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 22.5C20.5 20.6 22 19 24 19C26 19 27.5 20.6 27.5 22.5C27.5 25.2 24 29 24 29C24 29 20.5 25.2 20.5 22.5Z"
          stroke="currentColor"
          strokeWidth="1.55"
        />
        <circle cx="24" cy="22.5" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'natural-extracts',
    title: '100% Natural Extracts',
    note: 'Cold-pressed actives',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M10 24H38C38 33 32 39 24 39C16 39 10 33 10 24Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <path d="M16.5 39L15 42.5H33L31.5 39" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27.5 24L35 12.2C35.8 11 37.8 12.2 37 13.5L30.8 24" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        <circle cx="18.5" cy="17.5" r="1.9" stroke="currentColor" strokeWidth="1.45" />
        <circle cx="23.5" cy="13.5" r="1.3" stroke="currentColor" strokeWidth="1.35" />
      </svg>
    ),
  },
  {
    id: 'vegan',
    title: '100% Vegan',
    note: 'Cruelty-free standard',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M23.5 33.5C15 33.5 9.5 27.5 9.5 19C17 18 22.8 22.2 23.5 33.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <path d="M23.5 33.5C23.5 24 29.5 18 39.5 19C38.5 27.5 33 33.5 23.5 33.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <line x1="23.5" y1="33.5" x2="14" y2="22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="23.5" y1="33.5" x2="34.5" y2="22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

/**
 * Shopify OS 2.0 Mapping: sections/product-commitments.liquid
 * Single horizontal 6-pillar strip on desktop (lg:grid-cols-6),
 * compact 2-column stacked tiles on mobile (grid-cols-2).
 */
export default function PdpCommittedToNature() {
  return (
    <section
      className="py-8 sm:py-10 bg-[#eae2da]/45 border-y border-[#eae2da]"
      aria-labelledby="committed-nature-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h2
          id="committed-nature-heading"
          className="font-editorial text-2xl sm:text-3xl text-[#1f2421]"
        >
          Committed to You & Nature
        </h2>

        {/* Single Horizontal Strip on Desktop | Compact 2-Column Stack on Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {COMMITMENTS.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl bg-[#fbf9eb] border border-[#eae2da] hover:border-[#4a6d52]/40 px-3 py-3.5 sm:p-4 flex flex-col items-center justify-center text-center gap-2 transition-all duration-200 hover:shadow-[0_8px_20px_rgba(74,109,82,0.08)]"
            >
              <div className="w-11 h-11 rounded-full bg-[#e4ebdb]/80 group-hover:bg-[#4a6d52] text-[#4a6d52] group-hover:text-[#fbf9eb] flex items-center justify-center transition-colors duration-200 shrink-0">
                {item.icon}
              </div>
              <p className="text-xs font-semibold text-[#1f2421] leading-snug">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

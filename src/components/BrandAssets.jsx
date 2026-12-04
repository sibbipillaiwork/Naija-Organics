import React from 'react';

/**
 * Approved Naija ORGANICS wordmark lockup per 2024 Brand Guidelines (p.13–20):
 * - Never cropped, outlined, or placed on busy backgrounds.
 * - Approved colorways only: 'ink' (#1f2421), 'white' (#ffffff), 'forest' (#4a6d52), 'brown' (#8d7c68).
 */
export function NaijaLogo({ variant = 'ink', size = 'md', className = '' }) {
  const colorMap = {
    ink: 'text-[#1f2421]',
    white: 'text-white',
    forest: 'text-[#4a6d52]',
    brown: 'text-[#8d7c68]',
  };

  const sizeMap = {
    sm: { main: 'text-[22px] leading-[0.92]', sub: 'text-[8.5px] tracking-[0.29em] mt-[3px]' },
    md: { main: 'text-[26px] md:text-[29px] leading-[0.9]', sub: 'text-[9.5px] md:text-[10.5px] tracking-[0.31em] mt-[4px]' },
    lg: { main: 'text-[36px] leading-[0.88]', sub: 'text-[13px] tracking-[0.31em] mt-[5px]' },
  };

  const s = sizeMap[size] || sizeMap.md;

  return (
    <span
      className={`inline-flex flex-col items-center select-none ${colorMap[variant] || colorMap.ink} ${className}`}
      aria-label="Naija ORGANICS"
    >
      <span className={`font-sans font-bold tracking-[-0.03em] ${s.main}`}>
        Naija
      </span>
      <span className={`font-sans font-normal uppercase ${s.sub} pl-[0.25em]`}>
        ORGANICS
      </span>
    </span>
  );
}

/**
 * ECOCERT COSMOS ORGANIC Seal SVG inspired by Brand Guideline p.24
 */
export function EcocertSeal({ className = 'w-16 h-16', tone = 'forest' }) {
  const strokeColor = tone === 'white' ? '#ffffff' : tone === 'brown' ? '#8d7c68' : '#4a6d52';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ECOCERT COSMOS Organic Certified Seal"
    >
      <circle cx="50" cy="50" r="46" stroke={strokeColor} strokeWidth="2.2" />
      <circle cx="50" cy="50" r="41" stroke={strokeColor} strokeWidth="0.9" strokeDasharray="2 2" />
      {/* Scalloped inner leaf emblem */}
      <path
        d="M34 45C34 38 41 34 50 34C59 34 66 38 66 45C66 52 59 56 50 56C41 56 34 52 34 45Z"
        stroke={strokeColor}
        strokeWidth="1.6"
      />
      <text
        x="50"
        y="44"
        textAnchor="middle"
        fill={strokeColor}
        fontSize="7.5"
        fontWeight="700"
        fontFamily="Poppins, sans-serif"
        letterSpacing="0.8"
      >
        ECO
      </text>
      <text
        x="50"
        y="52"
        textAnchor="middle"
        fill={strokeColor}
        fontSize="7.5"
        fontWeight="700"
        fontFamily="Poppins, sans-serif"
        letterSpacing="0.8"
      >
        CERT
      </text>
      <text
        x="50"
        y="69"
        textAnchor="middle"
        fill={strokeColor}
        fontSize="6.8"
        fontWeight="600"
        fontFamily="Poppins, sans-serif"
        letterSpacing="1.1"
      >
        COSMOS
      </text>
      <text
        x="50"
        y="78"
        textAnchor="middle"
        fill={strokeColor}
        fontSize="6.2"
        fontWeight="500"
        fontFamily="Poppins, sans-serif"
        letterSpacing="1"
      >
        ORGANIC
      </text>
    </svg>
  );
}

/**
 * Clean line-art botanical & certification icons matching Brand Guideline p.23–24
 */
export function TrustAttributeIcon({ type, className = 'w-11 h-11 text-[#4a6d52]' }) {
  switch (type) {
    case 'cosmos':
      return <EcocertSeal className={className} tone="forest" />;
    case 'vegan':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M24 34V22M24 26C17 26 14 21 14 16C19 16 24 19 24 26ZM24 24C31 24 34 19 34 14C29 14 24 17 24 24Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'sulphateFree':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="24" cy="24" rx="11" ry="4.5" transform="rotate(45 24 24)" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="24" cy="24" rx="11" ry="4.5" transform="rotate(-45 24 24)" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="24" cy="24" r="2.2" fill="currentColor" />
          <path d="M14 34L34 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'naturalExtracts':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M15 24H33C33 30 29 34 24 34C19 34 15 30 15 24Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M27 24L32 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="21" cy="18" r="1.3" fill="currentColor" />
          <circle cx="24.5" cy="15.5" r="1" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}

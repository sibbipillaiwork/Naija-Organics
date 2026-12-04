import React from 'react';
import { TrustAttributeIcon } from '../components/BrandAssets';

const TRUST_PILLARS = [
  {
    icon: 'cosmos',
    title: 'ECOCERT COSMOS Organic',
    description: 'Independently audited organic origin & green chemistry',
  },
  {
    icon: 'vegan',
    title: '100% Vegan & Cruelty-Free',
    description: 'Pure plant-derived actives, never tested on animals',
  },
  {
    icon: 'sulphateFree',
    title: 'Sulphate & Paraben Free',
    description: 'No SLS/SLES, silicones, petrochemicals, or synthetic dyes',
  },
  {
    icon: 'naturalExtracts',
    title: '100% Natural Extracts',
    description: 'Cold-pressed oils & steam-distilled essential botanicals',
  },
];

/**
 * Shopify OS 2.0 Mapping: sections/trust-strip.liquid
 * 4-column desktop / 2x2 mobile trust & certification bar directly below Hero.
 */
export default function TrustStrip() {
  return (
    <section
      className="bg-[#e4ebdb] border-b border-[#eae2da]"
      aria-label="Certifications and quality standards"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-3.5"
            >
              <div className="shrink-0 flex items-center justify-center">
                <TrustAttributeIcon type={pillar.icon} className="w-11 h-11 text-[#4a6d52]" />
              </div>
              <div>
                <h2 className="font-sans text-xs sm:text-[13px] font-semibold text-[#1f2421] leading-snug">
                  {pillar.title}
                </h2>
                <p className="text-[11px] text-[#525854] leading-relaxed mt-0.5 hidden sm:block">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EcocertSeal } from '../components/BrandAssets';

const STANDARDS = [
  'Certified soil-to-bottle organic farming & biodegradable plant chemistry',
  'Zero sulphates (SLS/SLES), parabens, silicones, or synthetic fragrances',
  '100% vegan, cruelty-free & small-batch crafted in Ankola, Karnataka',
];

/**
 * Section 6: ECOCERT COSMOS-Organic Certified (Image with Text)
 */
export default function EcocertEditorial({ onExploreStandards }) {
  return (
    <section
      id="ecocert-certified"
      className="py-14 sm:py-18 bg-[#eae2da]/55 border-b border-[#eae2da]"
      aria-labelledby="ecocert-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Framed Botanical & Packaging Composition + Prominent ECOCERT Seal */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden bg-[#fbf9eb] border border-[#eae2da] aspect-[4/3.6] shadow-[0_18px_45px_rgba(31,36,33,0.06)]">
              <img
                src="/images/ecocert-editorial.jpg"
                alt="ECOCERT COSMOS-Organic botanical formulation and cold-pressed oil pipette"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 right-4 sm:bottom-5 sm:right-5 rounded-2xl bg-[#fbf9eb]/95 backdrop-blur-xs border border-[#eae2da] px-4 py-3 flex items-center gap-3 shadow-lg">
              <EcocertSeal className="w-12 h-12 shrink-0" tone="forest" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4a6d52]">
                  Ecocert Greenlife
                </p>
                <p className="text-[11px] text-[#1f2421] leading-snug">
                  COSMOS-Organic Standard
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-5 pt-3 lg:pt-0">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold">
              Verified Integrity • Soil to Bottle
            </p>
            <h2
              id="ecocert-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#1f2421]"
            >
              ECOCERT COSMOS-Organic Certified
            </h2>
            <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">
              At Naija ORGANICS, purity is audited—not assumed. Every certified formulation meets the global
              COSMOS-Organic benchmark: verifying organic farming origins, green chemistry processing,
              100% vegan ethics, and small-batch freshness crafted in Karnataka.
            </p>

            <ul className="space-y-2.5">
              {STANDARDS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#1f2421]">
                  <span className="w-5 h-5 rounded-full bg-[#4a6d52] text-[#fbf9eb] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={2.4} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={onExploreStandards}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Explore Our Standards</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

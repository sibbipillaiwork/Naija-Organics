import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { EcocertSeal } from '../components/BrandAssets';

const STANDARDS_LIST = [
  'Minimum 95% of physically processed plant ingredients sourced from certified organic farming',
  'Green chemistry formulation — zero SLS/SLES, parabens, petrochemicals, silicones, or PEGs',
  '100% pure essential oils & botanical hydrosols with zero synthetic fragrances or artificial dyes',
  'Small-batch crafted at Prakruti Products Pvt. Ltd., Ankola, Karnataka under Mfg License AUS-725',
];

/**
 * Shopify OS 2.0 Mapping: sections/image-with-text-ecocert.liquid
 * Editorial Split Section explaining The ECOCERT COSMOS Difference.
 */
export default function EcocertEditorial({ onExploreStandards }) {
  return (
    <section
      id="ecocert-difference"
      className="py-16 sm:py-22 bg-[#eae2da]/60 border-y border-[#eae2da]"
      aria-labelledby="ecocert-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Botanical Flatlay */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[28px] overflow-hidden bg-[#eae2da] border border-[#8d7c68]/20 aspect-[4/3.6] shadow-[0_20px_50px_rgba(31,36,33,0.08)]">
              <img
                src="/images/ecocert-editorial.jpg"
                alt="Golden botanical oil dropper over pure emulsion and chamomile blossoms"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 right-6 bg-[#fbf9eb] border border-[#eae2da] rounded-2xl px-5 py-3.5 shadow-lg">
              <EcocertSeal className="w-12 h-12 shrink-0" tone="forest" />
              <div>
                <p className="text-xs font-semibold text-[#1f2421]">Ecocert Greenlife</p>
                <p className="text-[11px] text-[#525854]">Audited COSMOS Organic Purity</p>
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#4a6d52] font-semibold">
              Certified Integrity
            </p>
            <h2 id="ecocert-heading" className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-[#1f2421]">
              The ECOCERT COSMOS Difference
            </h2>
            <p className="text-sm sm:text-base text-[#525854] leading-[1.75]">
              “Natural” is easy to print on a label—<span className="text-[#1f2421] font-medium">COSMOS Organic</span> is earned.
              Every Naija ORGANICS formula undergoes rigorous third-party auditing by Ecocert Greenlife,
              verifying organic soil origin, biodegradable plant chemistry, and ethical cruelty-free production.
            </p>

            <ul className="space-y-3 pt-2">
              {STANDARDS_LIST.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#4a6d52] text-[#fbf9eb] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-xs sm:text-sm text-[#1f2421] leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <button
                type="button"
                onClick={onExploreStandards}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4a6d52] hover:text-[#3b5842] border-b border-[#4a6d52] pb-1 transition-colors cursor-pointer"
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

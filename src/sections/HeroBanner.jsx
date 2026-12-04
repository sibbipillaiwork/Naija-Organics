import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { EcocertSeal } from '../components/BrandAssets';

/**
 * Shopify OS 2.0 Mapping: sections/hero-banner.liquid
 * Split botanical editorial hero using Chalk Pastel (#fbf9eb), Mint Green (#e4ebdb), and Forest Green (#4a6d52).
 */
export default function HeroBanner({ onShopOrganic }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#fbf9eb] border-b border-[#eae2da]"
      aria-label="Hero showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e4ebdb] text-[#4a6d52] text-xs font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ECOCERT COSMOS Organic Certified</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] text-[#1f2421] tracking-[-0.015em]">
              Where Nature <br className="hidden sm:inline" />
              <span className="italic text-[#4a6d52] font-normal">Meets</span> Nurture
            </h1>

            <p className="text-sm sm:text-base text-[#525854] leading-[1.7] max-w-xl mx-auto lg:mx-0">
              Small-batch Indian botanical haircare, skin cleansers, and cold-processed soaps—crafted with
              100% vegan plant extracts, pure essential oils, and certified organic purity you can trace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <button
                type="button"
                onClick={onShopOrganic}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a6d52]"
              >
                <span>Shop Certified Organic</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#ecocert-difference"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#8d7c68]/45 hover:border-[#4a6d52] text-[#1f2421] hover:text-[#4a6d52] text-sm font-medium transition-colors duration-200 cursor-pointer"
              >
                Our ECOCERT Standard
              </a>
            </div>

            {/* Clean Trust Micro-metrics */}
            <div className="pt-4 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 border-t border-[#eae2da]">
              <div>
                <p className="font-editorial text-2xl text-[#4a6d52]">98%+</p>
                <p className="text-[11px] text-[#525854]">Natural Origin</p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#4a6d52]">100%</p>
                <p className="text-[11px] text-[#525854]">Vegan & Cruelty-Free</p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#4a6d52]">Small Batch</p>
                <p className="text-[11px] text-[#525854]">Ankola, Karnataka</p>
              </div>
            </div>
          </div>

          {/* Editorial Botanical Visual Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[28px] overflow-hidden bg-[#e4ebdb] border border-[#eae2da] aspect-[4/4.3] sm:aspect-[16/13] lg:aspect-[4/4.4] shadow-[0_24px_60px_rgba(74,109,82,0.12)]">
              <img
                src="/images/hero-botanical.jpg"
                alt="Naija ORGANICS amber apothecary bottles on travertine limestone with fresh eucalyptus"
                className="w-full h-full object-cover object-center"
              />

              {/* Crisp ECOCERT COSMOS Organic Seal Badge */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#fbf9eb]/95 backdrop-blur-sm border border-[#eae2da] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-md max-w-[265px]">
                <EcocertSeal className="w-12 h-12 shrink-0" tone="forest" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4a6d52]">
                    ECOCERT Certified
                  </p>
                  <p className="text-[11px] text-[#1f2421] leading-snug mt-0.5">
                    COSMOS Organic Standard • Zero Sulphates & Parabens
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

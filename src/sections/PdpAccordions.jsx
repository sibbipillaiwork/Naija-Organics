import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

/**
 * Shopify OS 2.0 Mapping: sections/product-accordions.liquid (#details)
 * Expandable tabs for How to Use, Full Ingredients (INCI), ECOCERT COSMOS & Safety, and Shipping & Returns.
 */
export default function PdpAccordions({ product, onOpenPolicy }) {
  const [openId, setOpenId] = useState('how-to-use');

  return (
    <section id="details" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="details-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold">
            Full Transparency
          </p>
          <h2 id="details-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Ritual Details & INCI Breakdown
          </h2>
          <p className="text-xs sm:text-sm text-[#525854] leading-relaxed">
            Every ingredient, organic certification ratio, and shipping promise disclosed plainly—no hidden parfum blends or fine-print exclusions.
          </p>
        </div>

        <div className="lg:col-span-8 rounded-3xl bg-white border border-[#eae2da] divide-y divide-[#eae2da] px-5 sm:px-7">
          {product.accordions.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1 group"
                >
                  <div>
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#1f2421] group-hover:text-[#4a6d52] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11.5px] text-[#8d7c68] mt-0.5">{item.summary}</p>
                  </div>
                  <span
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#4a6d52] border-[#4a6d52] text-white'
                        : 'bg-[#fbf9eb] border-[#eae2da] text-[#1f2421]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-3.5 pb-1 pr-2 space-y-3">
                    <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">
                      {item.body}
                    </p>
                    {item.id === 'shipping-returns' && (
                      <div className="flex flex-wrap gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() => onOpenPolicy('shipping-policy')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a6d52] hover:underline cursor-pointer"
                        >
                          <span>Read Shipping Policy</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPolicy('refund-policy')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a6d52] hover:underline cursor-pointer"
                        >
                          <span>Read Refund & Return Policy</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

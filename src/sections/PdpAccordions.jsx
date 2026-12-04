import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * Shopify OS 2.0 Mapping: sections/product-accordions.liquid (#details)
 * Ordered expandable tabs:
 * 1. Description
 * 2. Key Benefits
 * 3. Why Choose Naija
 * 4. How to Use
 */
export default function PdpAccordions({ product }) {
  const [openId, setOpenId] = useState('description');

  return (
    <section id="details" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="details-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold">
            Product Guide
          </p>
          <h2 id="details-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
            Ritual Details
          </h2>
          <p className="text-xs sm:text-sm text-[#525854] leading-relaxed">
            Everything you need to know about our Oudh & Green Tea Organic Body Wash—benefits, ethos, and daily ritual steps.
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
                    {item.body && (
                      <p className="text-xs sm:text-sm text-[#525854] leading-[1.75]">
                        {item.body}
                      </p>
                    )}

                    {item.bullets && (
                      <ul className="space-y-2.5">
                        {item.bullets.map((bullet) => (
                          <li key={bullet.heading} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#525854] leading-relaxed">
                            <span className="w-5 h-5 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" strokeWidth={2.4} />
                            </span>
                            <span>
                              <strong className="text-[#1f2421] font-semibold">{bullet.heading}:</strong>{' '}
                              {bullet.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.steps && (
                      <ol className="space-y-2.5">
                        {item.steps.map((step, idx) => (
                          <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-[#525854] leading-relaxed">
                            <span className="w-5 h-5 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[10.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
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

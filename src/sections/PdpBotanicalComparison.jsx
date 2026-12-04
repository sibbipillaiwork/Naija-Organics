import React from 'react';
import { Check, X as XIcon, Sparkles, Droplets, Leaf, ShieldCheck, HeartHandshake } from 'lucide-react';
import { EcocertSeal } from '../components/BrandAssets';

const ICON_MAP = {
  oudh: Sparkles,
  'green-tea': Leaf,
  'botanical-blend': Droplets,
  'sulphate-free': ShieldCheck,
  vegan: HeartHandshake,
};

/**
 * Shopify OS 2.0 Mapping:
 * - sections/product-botanicals.liquid (Key Botanicals & Highlights Strip)
 * - sections/product-comparison.liquid (Why Naija Organic vs. Regular "Natural" Brands)
 */
export default function PdpBotanicalComparison({ product }) {
  return (
    <div className="space-y-14 sm:space-y-18">
      {/* Key Botanicals & Highlights Strip */}
      <section className="py-12 sm:py-14 bg-[#e4ebdb]/55 border-y border-[#eae2da]" aria-labelledby="botanicals-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#4a6d52] font-semibold mb-1">
                Active Formulation Breakdown
              </p>
              <h2 id="botanicals-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
                Key Botanicals & Clean Standards
              </h2>
            </div>
            <p className="text-xs text-[#525854] max-w-md">
              Every active is thoughtfully chosen for skin-barrier calm without harsh foaming chemicals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {product.botanicalHighlights.map((item) => {
              const Icon = ICON_MAP[item.id] || Leaf;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-[#fbf9eb] border border-[#eae2da] p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#e4ebdb] text-[#4a6d52] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-editorial text-xl text-[#1f2421] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8d7c68] mt-1">
                      {item.role}
                    </p>
                  </div>
                  <p className="text-xs text-[#525854] leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Naija Organic vs. Regular "Natural" Brands */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="comparison-heading">
        <div className="rounded-3xl bg-[#eae2da]/55 border border-[#eae2da] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8d7c68] font-semibold mb-1">
                Zero Greenwashing
              </p>
              <h2 id="comparison-heading" className="font-editorial text-3xl sm:text-4xl text-[#1f2421]">
                Why Naija ORGANICS vs. Regular “Natural” Brands
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#fbf9eb] border border-[#eae2da] self-start">
              <EcocertSeal className="w-10 h-10 shrink-0" tone="forest" />
              <div className="text-left">
                <p className="text-xs font-semibold text-[#1f2421]">ECOCERT Audited</p>
                <p className="text-[10.5px] text-[#525854]">COSMOS Organic Standard</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#8d7c68]/25">
                  <th className="py-3.5 pr-4 text-xs uppercase tracking-wider text-[#8d7c68] font-semibold w-[26%]">
                    Standard
                  </th>
                  <th className="py-3.5 px-4 text-sm font-semibold text-[#fbf9eb] bg-[#4a6d52] rounded-t-2xl w-[37%]">
                    Naija ORGANICS (COSMOS)
                  </th>
                  <th className="py-3.5 pl-4 text-xs uppercase tracking-wider text-[#525854] font-semibold w-[37%]">
                    Regular “Natural” Body Washes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8d7c68]/15 text-xs sm:text-[13px]">
                {product.comparisonRows.map((row, idx) => {
                  const isLast = idx === product.comparisonRows.length - 1;
                  return (
                    <tr key={row.feature}>
                      <td className="py-4 pr-4 font-semibold text-[#1f2421]">
                        {row.feature}
                      </td>
                      <td
                        className={`py-4 px-4 bg-[#e4ebdb]/80 text-[#1f2421] font-medium ${
                          isLast ? 'rounded-b-2xl' : ''
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#4a6d52] text-white flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" strokeWidth={2.5} />
                          </span>
                          <span>{row.naija}</span>
                        </div>
                      </td>
                      <td className="py-4 pl-4 text-[#525854]">
                        <div className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#eae2da] text-[#8d7c68] flex items-center justify-center shrink-0 mt-0.5">
                            <XIcon className="w-3 h-3" strokeWidth={2.3} />
                          </span>
                          <span>{row.regular}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ACTIVE_OFFERS } from '../data/storeData';

/**
 * Shopify OS 2.0 Mapping: snippets/product-active-offers.liquid
 * Lean horizontal Buy Box offer cards displaying only:
 * 1. Discount title
 * 2. Concise description
 * 3. Code: <CODE> + Copy button
 */
export default function ActiveOffers() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyCode = async (offer) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(offer.code);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = offer.code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } finally {
      setCopiedId(offer.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === offer.id ? null : prev));
      }, 2200);
    }
  };

  return (
    <div id="active-offers" className="space-y-2" aria-label="Active Offers">
      <h2 className="font-sans text-xs font-semibold text-[#1f2421]">
        Active Offers
      </h2>

      <div className="grid grid-flow-col auto-cols-[76%] sm:auto-cols-[54%] gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {ACTIVE_OFFERS.map((offer) => {
          const isCopied = copiedId === offer.id;

          return (
            <div
              key={offer.id}
              className="rounded-xl bg-[#fbf9eb] border border-[#eae2da] px-3 py-2.5 flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-[12.5px] font-semibold text-[#4a6d52] leading-tight">
                  {offer.title}
                </p>
                <p className="text-[11px] text-[#525854] leading-snug mt-1">
                  {offer.description}
                </p>
              </div>

              <div className="pt-1.5 border-t border-dashed border-[#eae2da] flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#525854]">
                  Code:{' '}
                  <strong className="font-mono font-semibold text-[#1f2421] tracking-wider">
                    {offer.code}
                  </strong>
                </span>

                <button
                  type="button"
                  onClick={() => handleCopyCode(offer)}
                  aria-label={`Copy discount code ${offer.code}`}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer shrink-0 ${
                    isCopied
                      ? 'bg-[#1f2421] text-[#fbf9eb]'
                      : 'bg-[#e4ebdb] hover:bg-[#4a6d52] text-[#4a6d52] hover:text-white'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3 text-[#dbb489]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

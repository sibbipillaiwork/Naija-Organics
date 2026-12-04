import React, { useState } from 'react';
import { X, CheckCircle2, User, Mail } from 'lucide-react';
import { BRAND_INFO, POLICY_PAGES } from '../data/storeData';
import { EcocertSeal, NaijaLogo } from './BrandAssets';

/**
 * Policy & ECOCERT Standards Modal (maps to Shopify templates/page.*.json)
 */
export function PolicyModal({ policyId, onClose }) {
  if (!policyId) return null;

  const isStandards = policyId === 'ecocert-standards';
  const page = isStandards
    ? {
        title: 'ECOCERT COSMOS Organic Standards',
        subtitle: 'Audited by Ecocert Greenlife — Full Ingredient Transparency',
        sections: [
          {
            heading: 'What COSMOS Organic Guarantees',
            body: 'At least 95% of physically processed agro-ingredients in our leave-on and rinse-off formulations are certified organic, and over 98% of total ingredients are of natural origin.',
          },
          {
            heading: 'Strict Exclusion List',
            body: 'Zero SLS/SLES, zero parabens, zero petrochemicals, zero silicones, zero PEGs, zero GMOs, and zero animal testing at every tier of our supply chain.',
          },
          {
            heading: 'Small-Batch Indian Craftsmanship',
            body: `Manufactured and marketed in small batches by ${BRAND_INFO.manufacturer} (Mfg License: ${BRAND_INFO.mfgLicense}).`,
          },
        ],
      }
    : POLICY_PAGES[policyId];

  if (!page) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={page.title}
    >
      <div className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto drawer-scroll rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close page modal"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white border border-[#eae2da] flex items-center justify-center text-[#1f2421] hover:bg-[#eae2da]/50 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          {isStandards && <EcocertSeal className="w-11 h-11" tone="forest" />}
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#4a6d52] font-semibold">
              Naija ORGANICS Storefront Information
            </p>
            <h2 className="font-editorial text-3xl text-[#1f2421] mt-0.5">{page.title}</h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#8d7c68] font-medium mb-6 pb-4 border-b border-[#eae2da]">
          {page.subtitle}
        </p>

        <div className="space-y-5">
          {page.sections.map((sec) => (
            <div key={sec.heading} className="space-y-1.5">
              <h3 className="font-editorial text-xl text-[#1f2421]">{sec.heading}</h3>
              <p className="text-xs sm:text-sm text-[#525854] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t border-[#eae2da] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#4a6d52] text-white text-xs font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Customer Account Sign-In / Order Lookup Modal (maps to Shopify Customer Accounts)
 */
export function AccountModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Customer Account"
    >
      <div className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl bg-[#fbf9eb] border border-[#eae2da] shadow-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white border border-[#eae2da] flex items-center justify-center text-[#1f2421] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <NaijaLogo variant="forest" size="sm" />
          <h2 className="font-editorial text-2xl text-[#1f2421] mt-3">
            Customer Ritual Account
          </h2>
          <p className="text-xs text-[#525854] mt-1">
            Sign in with your email to view past orders and saved botanicals.
          </p>
        </div>

        {sent ? (
          <div className="p-5 rounded-2xl bg-[#e4ebdb] text-center space-y-2">
            <CheckCircle2 className="w-9 h-9 text-[#4a6d52] mx-auto" />
            <p className="text-sm font-medium text-[#1f2421]">
              One-time login link sent to {email}
            </p>
            <p className="text-xs text-[#525854]">
              Check your inbox to access your Shopify Customer Account.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="account-email" className="block text-xs font-medium text-[#1f2421] mb-1.5">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-[#8d7c68] absolute left-3.5" />
                <input
                  id="account-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="radhika@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#eae2da] text-sm text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Send Login Code</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

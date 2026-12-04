import React, { useState } from 'react';
import { Mail, Phone, MapPin, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { BRAND_INFO } from '../data/storeData';
import { NaijaLogo } from '../components/BrandAssets';

const POLICY_LINKS = [
  { id: 'about-us', label: 'About Us' },
  { id: 'contact-us', label: 'Contact Us' },
  { id: 'faq', label: 'FAQ' },
  { id: 'shipping-policy', label: 'Shipping Policy' },
  { id: 'refund-policy', label: 'Refund & Return Policy' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms-conditions', label: 'Terms & Conditions' },
];

/**
 * Shopify OS 2.0 Mapping: sections/footer.liquid
 * Forest Green (#4a6d52) footer with approved White Naija ORGANICS wordmark,
 * all 7 required policy links, customer care details, and clean payment trust badges.
 */
export default function Footer({ onSelectCategory, onOpenPolicy, hasMobileStickyBar = false }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      className={`bg-[#4a6d52] text-[#fbf9eb] border-t border-[#3b5842] ${
        hasMobileStickyBar ? 'pb-28 lg:pb-0' : ''
      }`}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <NaijaLogo variant="white" size="md" />
            <p className="font-editorial text-xl italic text-[#e4ebdb]">
              “{BRAND_INFO.tagline}”
            </p>
            <p className="text-xs text-[#e4ebdb]/90 leading-relaxed max-w-sm">
              Small-batch Indian personal care certified by Ecocert Greenlife according to COSMOS Organic standards.
              100% vegan, cruelty-free, and sustainably crafted.
            </p>

            {/* Newsletter Subscription */}
            <form onSubmit={handleSubscribe} className="pt-1 max-w-sm">
              <label htmlFor="newsletter-email" className="block text-[11px] uppercase tracking-[0.14em] text-[#fbf9eb]/85 font-semibold mb-2">
                Join Our Conscious Community
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 text-xs text-white">
                  <Check className="w-4 h-4 text-[#dbb489]" />
                  <span>Thank you for joining the Naija ORGANICS circle.</span>
                </div>
              ) : (
                <div className="flex items-center rounded-full bg-white/10 border border-white/25 focus-within:border-white p-1">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-transparent px-3.5 py-2 text-xs text-white placeholder:text-[#e4ebdb]/70 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="w-9 h-9 rounded-full bg-[#fbf9eb] text-[#4a6d52] hover:bg-[#e4ebdb] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Quick Shop Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] font-semibold text-[#dbb489]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-xs text-[#e4ebdb]">
              <li>
                <a
                  href="#bestsellers"
                  onClick={() => onSelectCategory('all')}
                  className="hover:text-white transition-colors"
                >
                  Shop All Essentials
                </a>
              </li>
              <li>
                <a
                  href="#bestsellers"
                  onClick={() => onSelectCategory('hair-care')}
                  className="hover:text-white transition-colors"
                >
                  Hair Care
                </a>
              </li>
              <li>
                <a
                  href="#bestsellers"
                  onClick={() => onSelectCategory('skin-body')}
                  className="hover:text-white transition-colors"
                >
                  Skin & Body Care
                </a>
              </li>
              <li>
                <a
                  href="#bestsellers"
                  onClick={() => onSelectCategory('handmade-soaps')}
                  className="hover:text-white transition-colors"
                >
                  Handmade Soaps (100g)
                </a>
              </li>
              <li>
                <a href="#ritual-combos" className="hover:text-white transition-colors">
                  Curated Value Combos
                </a>
              </li>
            </ul>
          </div>

          {/* All 7 Required Policy & Info Links */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] font-semibold text-[#dbb489]">
              Policies & Care
            </h3>
            <ul className="space-y-2.5 text-xs text-[#e4ebdb]">
              {POLICY_LINKS.map((policy) => (
                <li key={policy.id}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(policy.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {policy.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care & Manufacturer Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] font-semibold text-[#dbb489]">
              Customer Care
            </h3>
            <ul className="space-y-3 text-xs text-[#e4ebdb]">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#dbb489] shrink-0 mt-0.5" />
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-white transition-colors">
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#dbb489] shrink-0 mt-0.5" />
                <span>Toll-Free: {BRAND_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#dbb489] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {BRAND_INFO.manufacturer}
                  <br />
                  Mfg License: {BRAND_INFO.mfgLicense}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Clean Payment Trust Badges */}
        <div className="mt-12 pt-7 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#e4ebdb]/85 text-center md:text-left">
            © {new Date().getFullYear()} Naija ORGANICS — Prakruti Products Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Accepted payment methods">
            <span className="px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[10.5px] font-medium tracking-wide text-white">
              UPI
            </span>
            <span className="px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[10.5px] font-medium tracking-wide text-white">
              Cards
            </span>
            <span className="px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[10.5px] font-medium tracking-wide text-white">
              NetBanking
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#fbf9eb] text-[#4a6d52] text-[10.5px] font-semibold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Secure</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

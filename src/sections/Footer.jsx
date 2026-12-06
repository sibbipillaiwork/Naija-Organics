import React from 'react';
import { NaijaLogo } from '../components/BrandAssets';

const INFO_LINKS = [
  { id: 'track-order', label: 'Track your order' },
  { id: 'about-us', label: 'About Us' },
  { id: 'contact-us', label: 'Contact Us' },
  { id: 'faq', label: 'FAQ' },
  { id: 'blogs', label: 'Blogs', anchor: '#journal' },
];

const IMPORTANT_LINKS = [
  { id: 'shipping-policy', label: 'Shipping & Returns' },
  { id: 'terms-conditions', label: 'Terms & Conditions' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'refund-policy', label: 'Refund Policy' },
];

/**
 * Section 11: Compact Footer
 * Grounded in Mint Green (#e4ebdb) with #1f2421 & #4a6d52 typography.
 * 2-column link structure ("Information" + "Important Links"),
 * Naija ORGANICS mark on left + "Connect with us" social icons on right,
 * and centered "© 2026 Naija Organics. All rights reserved." below divider.
 */
export default function Footer({ onOpenPolicy, onJumpToAnchor, hasMobileStickyBar = false }) {
  const handleLinkClick = (link) => {
    if (link.anchor) {
      if (onJumpToAnchor) onJumpToAnchor(link.anchor);
      else {
        const el = document.querySelector(link.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onOpenPolicy(link.id);
  };

  return (
    <footer
      id="footer"
      className={`bg-[#e4ebdb] text-[#1f2421] border-t border-[#4a6d52]/15 ${
        hasMobileStickyBar ? 'pb-28 lg:pb-0' : ''
      }`}
      aria-label="Site footer"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        {/* Clean 2-Column Link Structure */}
        <div className="grid grid-cols-2 gap-8 max-w-2xl">
          <div className="space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#4a6d52]">
              Information
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#1f2421]">
              {INFO_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link)}
                    className="hover:text-[#4a6d52] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#4a6d52]">
              Important Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#1f2421]">
              {IMPORTANT_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link)}
                    className="hover:text-[#4a6d52] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Brand Mark Left + Connect With Us Social Row Right */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <NaijaLogo variant="forest" size="sm" className="items-start" />

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#4a6d52]">Connect with us</span>
            <div className="flex items-center gap-2">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#fbf9eb] border border-[#4a6d52]/20 hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#fbf9eb] border border-[#4a6d52]/20 hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#fbf9eb] border border-[#4a6d52]/20 hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#fbf9eb] border border-[#4a6d52]/20 hover:bg-[#4a6d52] text-[#4a6d52] hover:text-[#fbf9eb] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Subtle Divider & Centered Copyright */}
        <div className="pt-5 border-t border-[#4a6d52]/20 text-center">
          <p className="text-[11px] sm:text-xs text-[#4a6d52] font-medium">
            © 2026 Naija Organics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

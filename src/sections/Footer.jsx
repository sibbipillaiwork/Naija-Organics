import React, { useState } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone, Sprout } from 'lucide-react';
import { NaijaLogo } from '../components/BrandAssets';
import { BRAND_INFO } from '../data/storeData';

export const FOOTER_MENU_COLUMNS = [
  {
    id: 'important-links',
    heading: 'Important Links',
    links: [
      { id: 'track-order', label: 'Track Your Order' },
      { id: 'about-us', label: 'About Us' },
      { id: 'faq', label: 'FAQ' },
      {
        id: 'blogs',
        label: 'Blogs (The Botanical Journal)',
        anchor: '#journal',
        fallbackAnchor: '#brand-story',
      },
    ],
  },
  {
    id: 'information',
    heading: 'Information',
    links: [
      { id: 'refund-policy', label: 'Return & Refund Policy' },
      { id: 'shipping-policy', label: 'Shipping & Delivery Policy' },
      { id: 'privacy-policy', label: 'Privacy Policy' },
      { id: 'terms-conditions', label: 'Terms & Conditions' },
    ],
  },
  {
    id: 'support',
    heading: 'Support',
    links: [{ id: 'contact-us', label: 'Contact Us' }],
  },
];

export const FOOTER_LIQUID_SCHEMA = {
  name: 'Apothecary Footer',
  max_blocks: 3,
  settings: [
    {
      type: 'text',
      id: 'newsletter_eyebrow',
      label: 'Newsletter eyebrow',
      default: 'Join the Small-Batch List',
    },
    {
      type: 'text',
      id: 'newsletter_heading',
      label: 'Newsletter heading',
      default: 'Notes from the Apothecary',
    },
    {
      type: 'text',
      id: 'newsletter_subcopy',
      label: 'Newsletter subcopy',
      default: 'Early access to fresh batches, zero spam.',
    },
  ],
  blocks: [
    {
      type: 'menu_column',
      name: 'Footer Menu Column',
      settings: [
        {
          type: 'text',
          id: 'heading',
          label: 'Column heading',
          default: 'Important Links',
        },
        {
          type: 'link_list',
          id: 'menu',
          label: 'Shopify Navigation Menu',
        },
      ],
    },
  ],
};

/**
 * Botanical left-edge herbarium line-art engraving (leaves, stem, buds, droplets)
 */
function BotanicalLeftEngraving() {
  return (
    <svg
      viewBox="0 0 260 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none hidden md:block absolute -left-8 lg:left-0 top-2 h-[340px] lg:h-[390px] w-auto opacity-30 lg:opacity-40"
    >
      {/* Subtle Concentric Apothecary Orbit Rings */}
      <circle cx="34" cy="180" r="145" stroke="#dbb489" strokeWidth="0.7" strokeOpacity="0.32" strokeDasharray="3 5" />
      <circle cx="34" cy="180" r="105" stroke="#e4ebdb" strokeWidth="0.6" strokeOpacity="0.24" />

      {/* Main Sweeping Botanical Branch */}
      <path
        d="M-10 390 C38 320, 72 245, 76 168 C80 96, 114 48, 178 14"
        stroke="#dbb489"
        strokeWidth="1.25"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />

      {/* Camellia Green Tea Leaf 1 */}
      <path
        d="M68 232 C108 214, 152 224, 172 252 C136 270, 96 262, 68 232 Z"
        stroke="#e4ebdb"
        strokeWidth="1.15"
        strokeOpacity="0.65"
      />
      <path d="M68 232 C110 236, 140 242, 166 250" stroke="#e4ebdb" strokeWidth="0.75" strokeOpacity="0.45" />

      {/* Camellia Leaf 2 (Upper Left) */}
      <path
        d="M78 158 C34 134, 12 96, 18 58 C56 76, 80 112, 78 158 Z"
        stroke="#dbb489"
        strokeWidth="1.15"
        strokeOpacity="0.6"
      />
      <path d="M78 158 C54 122, 34 90, 22 64" stroke="#dbb489" strokeWidth="0.75" strokeOpacity="0.42" />

      {/* Camellia Leaf 3 (Upper Right) */}
      <path
        d="M92 104 C132 82, 174 88, 200 114 C168 138, 124 134, 92 104 Z"
        stroke="#dbb489"
        strokeWidth="1.1"
        strokeOpacity="0.58"
      />
      <path d="M92 104 C130 104, 164 108, 192 113" stroke="#dbb489" strokeWidth="0.75" strokeOpacity="0.38" />

      {/* Blossom Buds & Dew Droplets */}
      <path
        d="M42 296 C12 280, -4 252, 2 222 C32 238, 50 264, 42 296 Z"
        stroke="#e4ebdb"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <circle cx="148" cy="176" r="3" stroke="#dbb489" strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="116" cy="52" r="2.2" fill="#dbb489" fillOpacity="0.55" />
      <circle cx="204" cy="154" r="1.8" fill="#e4ebdb" fillOpacity="0.45" />
    </svg>
  );
}

/**
 * Botanical right-edge herbarium line-art engraving (rosemary, chamomile blossom, essential droplets)
 */
function BotanicalRightEngraving() {
  return (
    <svg
      viewBox="0 0 260 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none hidden md:block absolute -right-8 lg:right-0 top-2 h-[340px] lg:h-[390px] w-auto opacity-30 lg:opacity-40"
    >
      {/* Concentric Framing Rings */}
      <circle cx="226" cy="205" r="150" stroke="#e4ebdb" strokeWidth="0.7" strokeOpacity="0.28" strokeDasharray="3 5" />
      <circle cx="226" cy="205" r="102" stroke="#dbb489" strokeWidth="0.65" strokeOpacity="0.28" />

      {/* Sweeping Botanical Twig */}
      <path
        d="M270 398 C218 332, 186 258, 184 182 C182 110, 148 58, 86 18"
        stroke="#dbb489"
        strokeWidth="1.25"
        strokeOpacity="0.62"
        strokeLinecap="round"
      />

      {/* Pressed 5-Petal Chamomile Blossom */}
      <g transform="translate(154 114)" stroke="#dbb489" strokeOpacity="0.65" strokeWidth="1.05">
        <circle cx="0" cy="0" r="7" />
        <ellipse cx="0" cy="-19" rx="6" ry="12" />
        <ellipse cx="18" cy="-6" rx="12" ry="6" transform="rotate(-18 18 -6)" />
        <ellipse cx="11" cy="16" rx="6" ry="12" transform="rotate(-36 11 16)" />
        <ellipse cx="-11" cy="16" rx="6" ry="12" transform="rotate(36 -11 16)" />
        <ellipse cx="-18" cy="-6" rx="12" ry="6" transform="rotate(18 -18 -6)" />
      </g>

      {/* Rosemary / Narrow Leaf Pairs */}
      <path
        d="M185 212 C142 198, 108 210, 88 236 C126 250, 162 240, 185 212 Z"
        stroke="#e4ebdb"
        strokeWidth="1.15"
        strokeOpacity="0.62"
      />
      <path d="M185 212 C146 218, 118 224, 94 234" stroke="#e4ebdb" strokeWidth="0.75" strokeOpacity="0.42" />

      <path
        d="M196 278 C228 258, 250 226, 248 190 C216 208, 194 240, 196 278 Z"
        stroke="#dbb489"
        strokeWidth="1.1"
        strokeOpacity="0.52"
      />
      <path
        d="M138 66 C168 42, 206 38, 238 52 C214 78, 174 82, 138 66 Z"
        stroke="#e4ebdb"
        strokeWidth="1"
        strokeOpacity="0.48"
      />

      {/* Dew Drops */}
      <path
        d="M108 292 C108 292 100 304 100 310 C100 314.4 103.6 318 108 318 C112.4 318 116 314.4 116 310 C116 304 108 292 108 292 Z"
        stroke="#dbb489"
        strokeWidth="1.05"
        strokeOpacity="0.6"
      />
      <circle cx="88" cy="156" r="2.2" fill="#e4ebdb" fillOpacity="0.5" />
    </svg>
  );
}

/**
 * Shopify OS 2.0 Mapping: sections/footer.liquid
 * "The Apothecary Sign-Off" — Sculpted Forest Green (#4a6d52) footer featuring
 * sweeping botanical line-art flank creatives, Chalk Pastel (#fbf9eb) upward arch,
 * Small-Batch list signup, balanced 3-column navigation (`Important Links`,
 * `Information`, `Support`), NaijaLogo provenance strip + social pills, subtle lower
 * watermark, and grounded sign-off bar.
 */
export default function Footer({
  menuColumns = FOOTER_MENU_COLUMNS,
  onOpenPolicy,
  onJumpToAnchor,
  hasMobileStickyBar = false,
}) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  const handleLinkClick = (link) => {
    if (link.anchor) {
      const targetAnchor = document.querySelector(link.anchor)
        ? link.anchor
        : link.fallbackAnchor || '#top';

      if (onJumpToAnchor) {
        onJumpToAnchor(targetAnchor);
      } else {
        const el = document.querySelector(targetAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onOpenPolicy(link.id);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubscribedEmail(cleaned);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      className="relative bg-[#fbf9eb] text-[#fbf9eb]"
      aria-label="Site footer"
    >
      {/* Sweeping Organic Upward Curve (#fbf9eb -> #4a6d52) + Centered Botanical Crest */}
      <div className="relative w-full overflow-visible leading-none bg-[#fbf9eb]">
        <div className="w-full overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="block w-full h-10 sm:h-14 lg:h-18"
          >
            <path
              d="M0,80 C380,4 1060,4 1440,80 L1440,80 L0,80 Z"
              fill="#4a6d52"
            />
          </svg>
        </div>

        {/* Minimalist Botanical Seal Straddling the Arch Apex */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[29%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#4a6d52] border-2 border-[#fbf9eb] shadow-[0_6px_18px_rgba(31,36,33,0.12)] flex items-center justify-center text-[#dbb489]"
        >
          <Sprout className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.7} />
        </div>
      </div>

      {/* Main Forest Green Footer Canvas */}
      <div
        className={`relative overflow-hidden bg-[#4a6d52] ${
          hasMobileStickyBar ? 'pb-28 lg:pb-0' : ''
        }`}
      >
        {/* Warm Painterly Ambient Corner Radiance */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(219,180,137,0.13),transparent_36%),radial-gradient(circle_at_92%_20%,rgba(228,235,219,0.11),transparent_36%)]"
        />

        {/* Custom Fine-Line Botanical Flank Creatives Filling Desktop Side Margins */}
        <BotanicalLeftEngraving />
        <BotanicalRightEngraving />

        {/* Subtle Architectural Outer Vignette Frame on Desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-x-8 top-2 bottom-5 rounded-[36px] border border-[#dbb489]/12"
        />

        {/* Oversized Low-Opacity Wordmark Positioned Cleanly Across Lower Band */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-3 sm:bottom-1 flex justify-center overflow-hidden"
        >
          <span className="font-editorial whitespace-nowrap text-[14vw] sm:text-[12vw] lg:text-[10.5vw] leading-[0.78] tracking-[0.01em] text-[#fbf9eb]/[0.055]">
            Naija ORGANICS
          </span>
        </div>

        <div className="relative z-10 max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14 pt-6 sm:pt-9 pb-7 sm:pb-9">
          {/* ZONE A — Top Row (~38% Signup Card + ~62% Balanced 3-Column Shopify Menus) */}
          <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr] gap-8 lg:gap-14 items-start">
            {/* Left: Understated Small-Batch List Signup */}
            <div className="max-w-sm lg:pt-2 space-y-3.5">
              <div className="space-y-1.5">
                <span className="block w-5 h-[1.5px] bg-[#dbb489]/80" aria-hidden="true" />
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#dbb489]">
                  Join the Small-Batch List
                </p>
                <p className="font-editorial text-lg sm:text-xl text-[#fbf9eb]/95 leading-snug pt-0.5">
                  Notes from the Apothecary
                </p>
                <p className="font-sans text-xs text-[#e4ebdb]/80 leading-relaxed">
                  Early access to fresh batches, zero spam.
                </p>
              </div>

              {subscribedEmail ? (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fbf9eb]/[0.08] border border-[#dbb489]/45 px-3.5 py-2 text-xs text-[#fbf9eb] max-w-full"
                >
                  <span className="w-4 h-4 rounded-full bg-[#dbb489]/90 text-[#1f2421] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.4} />
                  </span>
                  <span className="truncate">
                    Subscribed <strong className="font-semibold text-[#dbb489]">{subscribedEmail}</strong>
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex items-center rounded-full bg-[#fbf9eb]/[0.06] border border-[#e4ebdb]/20 focus-within:border-[#dbb489]/75 focus-within:bg-[#fbf9eb]/[0.1] p-1 pl-3.5 transition-all"
                >
                  <label htmlFor="footer-small-batch-email" className="sr-only">
                    Email address for the Small-Batch List
                  </label>
                  <input
                    id="footer-small-batch-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 bg-transparent font-sans text-xs text-[#fbf9eb] placeholder:text-[#e4ebdb]/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to the Small-Batch List"
                    className="w-8 h-8 rounded-full bg-[#dbb489]/90 hover:bg-[#fbf9eb] text-[#1f2421] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbf9eb]"
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.1} />
                  </button>
                </form>
              )}
            </div>

            {/* Right: 3 Configurable Menu Columns (Important Links | Information | Support) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 lg:pt-2">
              {menuColumns.map((col, idx) => (
                <div
                  key={col.id}
                  className={`space-y-3.5 ${
                    idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div className="space-y-1.5">
                    <span className="block w-5 h-[1.5px] bg-[#dbb489]/80" aria-hidden="true" />
                    <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#dbb489]">
                      {col.heading}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-[13.5px] text-[#e4ebdb] font-sans">
                    {col.links.map((link) => (
                      <li key={link.id}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(link)}
                          className="hover:text-[#dbb489] hover:translate-x-0.5 transition-all cursor-pointer text-left leading-snug py-0.5"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Subtle Studio Support Details under Support column for visual balance */}
                  {col.id === 'support' && (
                    <div className="pt-1 space-y-2 text-xs text-[#e4ebdb]/80 font-sans">
                      <a
                        href={`tel:${BRAND_INFO.phone}`}
                        className="flex items-center gap-2 hover:text-[#dbb489] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#dbb489]/85 shrink-0" />
                        <span>{BRAND_INFO.phone}</span>
                      </a>
                      <a
                        href={`mailto:${BRAND_INFO.email}`}
                        className="flex items-center gap-2 hover:text-[#dbb489] transition-colors break-all"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#dbb489]/85 shrink-0" />
                        <span>{BRAND_INFO.email}</span>
                      </a>
                      <p className="flex items-center gap-2 text-[#e4ebdb]/75">
                        <MapPin className="w-3.5 h-3.5 text-[#dbb489]/85 shrink-0" />
                        <span>Ankola, Karnataka</span>
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ZONE B — Brand Lockup Left & Social Circles Right */}
          <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-5">
            <NaijaLogo variant="white" size="sm" className="items-center sm:items-start" />

            {/* 4 Circular Social Pill Buttons */}
            <div className="flex items-center justify-center gap-2.5 shrink-0">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[#fbf9eb]/10 border border-[#e4ebdb]/20 hover:border-[#dbb489] hover:bg-[#dbb489] text-[#e4ebdb] hover:text-[#1f2421] hover:-translate-y-0.5 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#fbf9eb]/10 border border-[#e4ebdb]/20 hover:border-[#dbb489] hover:bg-[#dbb489] text-[#e4ebdb] hover:text-[#1f2421] hover:-translate-y-0.5 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-[#fbf9eb]/10 border border-[#e4ebdb]/20 hover:border-[#dbb489] hover:bg-[#dbb489] text-[#e4ebdb] hover:text-[#1f2421] hover:-translate-y-0.5 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-[#fbf9eb]/10 border border-[#e4ebdb]/20 hover:border-[#dbb489] hover:bg-[#dbb489] text-[#e4ebdb] hover:text-[#1f2421] hover:-translate-y-0.5 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path
                    d="M9.1 8.9c.2-.3.4-.3.6-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4-.1.6.6.9 1.4 1.7 2.3 2.3.2.1.4.1.6-.1l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.3.6-.6.5-1.4.7-2.2.4-2.5-.8-4.7-3-5.5-5.5-.3-.8-.1-1.6.4-2.2z"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* ZONE C — Bottom Sign-Off Bar */}
          <div className="mt-8 sm:mt-11 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p className="font-sans text-[12px] text-[#e4ebdb]/80">
              © 2026 Naija Organics. All rights reserved.
            </p>
            <p className="font-editorial italic text-lg sm:text-xl text-[#dbb489] leading-none">
              Where Nature meets Nurture
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

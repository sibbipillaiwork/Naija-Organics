import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  User,
  ShoppingBag,
  X,
  ChevronDown,
  ArrowRight,
  Leaf,
  Truck,
} from 'lucide-react';
import { PRODUCTS, CONCERNS } from '../data/storeData';

const DESKTOP_PILL_NAV = [
  { id: 'bestsellers', label: 'Bestsellers', anchor: '#bestsellers' },
  { id: 'skin-body', label: 'Skin Care', anchor: '#shop-categories', hasMega: true },
  { id: 'hair-care', label: 'Hair Care', anchor: '#bestsellers', hasMega: true },
  { id: 'body-care', label: 'Body Care', anchor: '#shop-concerns' },
  { id: 'soaps', label: 'Handmade Soaps', anchor: '#shop-categories' },
  { id: 'results', label: 'Visible Results', anchor: '#visible-results' },
  { id: 'standards', label: 'Our Standards', anchor: '#ecocert-certified', highlight: true },
];

const MEGA_MENUS = {
  'hair-care': {
    products: [
      { label: 'Hibiscus & Brahmi Hair Cleanser', id: 'hibiscus-brahmi-hair-cleanser' },
      { label: 'Amla & Mulethi Hair Conditioner', id: 'amla-mulethi-hair-conditioner' },
      { label: 'Explore All Hair Care', anchor: '#bestsellers' },
    ],
    botanicals: [
      { label: 'Hibiscus & Brahmi', id: 'hibiscus-brahmi-hair-cleanser' },
      { label: 'Amla & Mulethi', id: 'amla-mulethi-hair-conditioner' },
    ],
    featuredRitual: {
      title: 'Hibiscus & Brahmi Cleanser',
      subtitle: 'Sulphate-free cleanse for hair strength & shine • ₹499',
      image: '/images/cat-haircare.jpg',
      productId: 'hibiscus-brahmi-hair-cleanser',
    },
  },
  'skin-body': {
    products: [
      { label: 'Oudh & Green Tea Body Cleanser', id: 'oudh-green-tea-body-cleanser' },
      { label: 'Lavender & Neroli Hand & Body Lotion', id: 'lavender-neroli-lotion' },
      { label: 'Saffron & Lemon Face Cleanser', id: 'saffron-lemon-face-cleanser' },
      { label: 'Chamomile & Narangi Face Cleanser', id: 'chamomile-narangi-face-cleanser' },
    ],
    botanicals: [
      { label: 'Oudh & Green Tea', id: 'oudh-green-tea-body-cleanser' },
      { label: 'Saffron & Lemon', id: 'saffron-lemon-face-cleanser' },
      { label: 'Lavender & Neroli', id: 'lavender-neroli-lotion' },
      { label: 'Sandalwood & Turmeric', id: 'sandalwood-turmeric-soap' },
    ],
    featuredRitual: {
      title: 'Oudh & Green Tea Cleanser',
      subtitle: 'Antioxidant daily body wash with Glycerin & Vit E • ₹449',
      image: '/images/prod-oudh-hero.jpg',
      productId: 'oudh-green-tea-body-cleanser',
    },
  },
};

const QUICK_VISUAL_CATS = [
  { id: 'hair', label: 'Hair', image: '/images/cat-haircare.jpg', anchor: '#bestsellers' },
  { id: 'skin', label: 'Skin', image: '/images/prod-saffron-cleanser.jpg', anchor: '#shop-categories' },
  { id: 'body', label: 'Body', image: '/images/cat-bodycare.jpg', anchor: '#shop-concerns' },
  { id: 'soaps', label: 'Soaps', image: '/images/cat-soaps.jpg', anchor: '#shop-categories' },
];

const MOBILE_EXPANDABLE_CATS = [
  {
    id: 'skin',
    label: 'Skin & Body',
    productIds: [
      'oudh-green-tea-body-cleanser',
      'lavender-neroli-lotion',
      'saffron-lemon-face-cleanser',
      'chamomile-narangi-face-cleanser',
    ],
  },
  {
    id: 'hair',
    label: 'Hair Care',
    productIds: [
      'hibiscus-brahmi-hair-cleanser',
      'amla-mulethi-hair-conditioner',
    ],
  },
  {
    id: 'soaps',
    label: 'Handmade Soaps',
    productIds: [
      'sandalwood-turmeric-soap',
      'aloevera-mint-soap',
      'rose-handmade-soap',
    ],
  },
];

/**
 * Shopify OS 2.0 Mapping: sections/header.liquid
 * - Desktop (1024px+): Two-row crisp white header with search & Mega-Shelf
 * - Mobile (<1024px): 56px sticky bar + lean slide-over navigation drawer
 */
export default function Header({
  cartCount,
  onOpenCart,
  onOpenProduct,
  onOpenPolicy,
  onOpenAccount,
  onSelectConcern,
  onGoHome,
}) {
  const [activeMega, setActiveMega] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchExpanded]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setSearchExpanded(false);
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const jumpToAnchor = (anchor) => {
    setActiveMega(null);
    setMobileDrawerOpen(false);
    if (onGoHome) {
      onGoHome(anchor);
      return;
    }
    const target = document.querySelector(anchor);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const trimmed = searchQuery.trim().toLowerCase();
  const searchResults = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.ingredients.toLowerCase().includes(trimmed)
      )
    : [];

  const activeMegaData = activeMega ? MEGA_MENUS[activeMega] : null;

  return (
    <header
      onMouseLeave={() => setActiveMega(null)}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#eae2da]"
    >
      {/* Mobile Sticky Top Bar (56px height) */}
      <div className="lg:hidden max-w-7xl mx-auto px-3.5 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-1.5 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#fbf9eb] cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="8.5" x2="20" y2="8.5" />
              <line x1="4" y1="15.5" x2="15" y2="15.5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setSearchExpanded((v) => !v)}
            aria-label="Toggle search"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#fbf9eb] cursor-pointer"
          >
            {searchExpanded ? <X className="w-4.5 h-4.5" /> : <Search className="w-4.5 h-4.5" />}
          </button>
        </div>

        {/* Centered Mobile Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            jumpToAnchor('#top');
          }}
          className="flex flex-col items-center leading-none cursor-pointer"
          aria-label="Naija ORGANICS Home"
        >
          <span className="font-editorial text-[22px] font-semibold tracking-[-0.02em] text-[#1f2421]">
            Naija
          </span>
          <span className="font-sans text-[8px] font-medium tracking-[0.26em] uppercase text-[#8d7c68] mt-0.5">
            ORGANICS
          </span>
        </a>

        {/* Right Cart Icon with Warm Accent Count Pill */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
          className="relative w-10 h-10 -mr-1 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#fbf9eb] cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5" strokeWidth={1.7} />
          <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#dbb489] text-[#1f2421] text-[10px] font-bold flex items-center justify-center">
            {cartCount}
          </span>
        </button>
      </div>

      {/* Desktop Header (1024px+): Logo + Center Search + Stacked Utilities & Second-Row Nav */}
      <div className="hidden lg:block">
        {/* Top Row */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
          {/* Left: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              jumpToAnchor('#top');
            }}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
            aria-label="Naija ORGANICS Home"
          >
            <Leaf className="w-5 h-5 text-[#4a6d52]" strokeWidth={1.8} />
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-[26px] font-semibold tracking-[-0.02em] text-[#1f2421]">
                Naija
              </span>
              <span className="font-sans text-[9px] font-medium tracking-[0.28em] uppercase text-[#8d7c68] mt-0.5">
                ORGANICS
              </span>
            </div>
          </a>

          {/* Center: Prominent Search Input + Live Results Dropdown */}
          <div className="flex-1 max-w-xl relative">
            <div className="flex items-center w-full rounded-xl bg-[#fbf9eb] border border-[#eae2da] focus-within:border-[#4a6d52] focus-within:bg-white px-3.5 py-2.5 transition-colors">
              <Search className="w-4 h-4 text-[#8d7c68] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search for "Oudh Body Wash" or botanical concerns...'
                aria-label="Search botanical products or concerns"
                className="w-full pl-2.5 pr-2 bg-transparent text-xs sm:text-[13px] text-[#1f2421] placeholder:text-[#8d7c68] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="text-[#8d7c68] hover:text-[#1f2421] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {trimmed && (
              <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white border border-[#eae2da] shadow-[0_18px_40px_rgba(31,36,33,0.12)] p-2.5 z-50 max-h-72 overflow-y-auto drawer-scroll grid grid-cols-1 gap-1.5">
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onOpenProduct(p);
                        setSearchQuery('');
                      }}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#fbf9eb] border border-transparent hover:border-[#eae2da] text-left cursor-pointer transition-colors"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#1f2421] truncate">
                          {p.title}
                        </p>
                        <p className="text-[11px] text-[#4a6d52] font-semibold">
                          {p.volume} • ₹{p.price}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="text-xs text-center text-[#525854] py-4">
                    No botanicals matched “{searchQuery}”. Try Oudh, Hibiscus, Saffron, or Soap.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right: Login, Track order, Cart */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Login or customer account"
              className="flex flex-col items-center gap-0.5 text-[#1f2421] hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              <User className="w-5 h-5" strokeWidth={1.65} />
              <span className="text-[11px] font-medium">Login</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenPolicy('track-order')}
              aria-label="Track order"
              className="flex flex-col items-center gap-0.5 text-[#1f2421] hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              <Truck className="w-5 h-5" strokeWidth={1.65} />
              <span className="text-[11px] font-medium">Track order</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
              className="relative flex flex-col items-center gap-0.5 text-[#1f2421] hover:text-[#4a6d52] transition-colors cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.65} />
                <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#dbb489] text-[#1f2421] text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              </div>
              <span className="text-[11px] font-medium">Cart</span>
            </button>
          </div>
        </div>

        {/* Bottom Centered Category Bar */}
        <nav
          className="border-t border-[#eae2da]/60 max-w-7xl mx-auto px-6 lg:px-8 h-11 flex items-center justify-center gap-7"
          aria-label="Primary navigation"
        >
          {DESKTOP_PILL_NAV.map((item) => {
            const isOpen = activeMega === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveMega(item.hasMega ? item.id : null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (item.hasMega) {
                      setActiveMega((prev) => (prev === item.id ? null : item.id));
                    } else {
                      jumpToAnchor(item.anchor);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap py-1 ${
                    isOpen
                      ? 'text-[#4a6d52] font-semibold'
                      : item.highlight
                        ? 'text-[#8d7c68] hover:text-[#4a6d52]'
                        : 'text-[#1f2421] hover:text-[#4a6d52]'
                  }`}
                >
                  {item.highlight && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#dbb489]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                  {item.hasMega && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Desktop Mega-Shelf Dropdown */}
      {activeMegaData && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#eae2da] shadow-[0_18px_40px_rgba(31,36,33,0.08)]">
          <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8 items-start">
            {/* Column 1: By Product */}
            <div className="col-span-4 space-y-3 border-r border-[#eae2da] pr-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8d7c68] font-semibold">
                By Product
              </p>
              <ul className="space-y-2">
                {activeMegaData.products.map((prod) => (
                  <li key={prod.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (prod.id) {
                          const found = PRODUCTS.find((p) => p.id === prod.id);
                          if (found) onOpenProduct(found);
                          setActiveMega(null);
                        } else if (prod.anchor) {
                          jumpToAnchor(prod.anchor);
                        }
                      }}
                      className="group flex items-center justify-between w-full text-left text-xs sm:text-[13px] font-medium text-[#1f2421] hover:text-[#4a6d52] py-1 cursor-pointer transition-colors"
                    >
                      <span>{prod.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: By Botanical */}
            <div className="col-span-4 space-y-3 border-r border-[#eae2da] pr-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8d7c68] font-semibold">
                By Botanical
              </p>
              <div className="flex flex-wrap gap-2">
                {activeMegaData.botanicals.map((bot) => (
                  <button
                    key={bot.id}
                    type="button"
                    onClick={() => {
                      const found = PRODUCTS.find((p) => p.id === bot.id);
                      if (found) onOpenProduct(found);
                      setActiveMega(null);
                    }}
                    className="px-3 py-1.5 rounded-full bg-[#fbf9eb] border border-[#eae2da] hover:border-[#4a6d52] hover:bg-[#e4ebdb]/60 text-xs font-medium text-[#1f2421] transition-colors cursor-pointer"
                  >
                    {bot.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3: Featured Ritual Card */}
            <div className="col-span-4">
              <div className="rounded-2xl bg-[#e4ebdb] border border-[#4a6d52]/15 p-3.5 flex items-center gap-4">
                <img
                  src={activeMegaData.featuredRitual.image}
                  alt={activeMegaData.featuredRitual.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#4a6d52] font-semibold">
                    Featured Botanical
                  </span>
                  <h3 className="font-editorial text-lg text-[#1f2421] leading-snug">
                    {activeMegaData.featuredRitual.title}
                  </h3>
                  <p className="text-[11px] text-[#525854]">
                    {activeMegaData.featuredRitual.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const found = PRODUCTS.find(
                        (p) => p.id === activeMegaData.featuredRitual.productId
                      );
                      if (found) onOpenProduct(found);
                      setActiveMega(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a6d52] hover:underline cursor-pointer pt-0.5"
                  >
                    <span>Shop Formula</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Search Dropdown */}
      {searchExpanded && (
        <div className="lg:hidden border-t border-[#eae2da] bg-[#fbf9eb] shadow-md">
          <div className="max-w-3xl mx-auto px-4 py-3 space-y-3">
            {/* Mobile input (desktop input is inline above) */}
            <div className="lg:hidden relative flex items-center">
              <Search className="w-4 h-4 text-[#8d7c68] absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ingredients, concerns..."
                aria-label="Search Naija ORGANICS products"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-[#eae2da] text-xs text-[#1f2421] focus:outline-none focus:border-[#4a6d52]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 text-[#8d7c68]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {trimmed && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto drawer-scroll">
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onOpenProduct(p);
                        setSearchExpanded(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#eae2da] hover:border-[#4a6d52] text-left cursor-pointer"
                    >
                      <img src={p.image} alt={p.title} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#1f2421] truncate">{p.title}</p>
                        <p className="text-[11px] text-[#4a6d52] font-semibold">
                          {p.volume} • ₹{p.price}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="col-span-full text-xs text-center text-[#525854] py-4">
                    No botanicals matched “{searchQuery}”. Try Oudh, Hibiscus, Saffron, or Soap.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lean Slide-Over Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#1f2421]/45 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />

          <aside className="relative w-[86vw] max-w-[340px] h-full bg-white shadow-2xl flex flex-col justify-between overflow-hidden">
            {/* Drawer Header */}
            <div className="px-4 h-14 flex items-center justify-between border-b border-[#eae2da] shrink-0">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#4a6d52]" strokeWidth={1.8} />
                <span className="font-editorial text-xl font-semibold text-[#1f2421]">
                  Naija{' '}
                  <span className="font-sans text-[9px] tracking-[0.24em] uppercase text-[#8d7c68]">
                    ORGANICS
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full bg-[#fbf9eb] flex items-center justify-center text-[#1f2421] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-5">
              {/* Inline Quick Search Bar inside Drawer */}
              <div className="space-y-2">
                <div className="flex items-center rounded-xl bg-[#fbf9eb] border border-[#eae2da] focus-within:border-[#4a6d52] px-3 py-2">
                  <Search className="w-4 h-4 text-[#8d7c68] shrink-0" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search cleansers, soaps, concerns..."
                    aria-label="Search products inside menu"
                    className="w-full pl-2 pr-1 bg-transparent text-xs text-[#1f2421] placeholder:text-[#8d7c68] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="text-[#8d7c68] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {trimmed && (
                  <div className="rounded-xl bg-[#fbf9eb] border border-[#eae2da] p-2 space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                    {searchResults.length > 0 ? (
                      searchResults.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            onOpenProduct(p);
                            setMobileDrawerOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-2.5 w-full p-1.5 rounded-lg bg-white text-left cursor-pointer"
                        >
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-9 h-9 rounded-md object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[11.5px] font-medium text-[#1f2421] truncate">
                              {p.title}
                            </p>
                            <p className="text-[10.5px] font-semibold text-[#4a6d52]">
                              ₹{p.price}
                            </p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <p className="text-[11px] text-center text-[#525854] py-2">
                        No matches for “{searchQuery}”
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Quick 4-Up Visual Category Strip */}
              <div className="grid grid-cols-4 gap-2">
                {QUICK_VISUAL_CATS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => jumpToAnchor(cat.anchor)}
                    className="group flex flex-col items-center gap-1.5 text-center cursor-pointer"
                  >
                    <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#fbf9eb]">
                      <img
                        src={cat.image}
                        alt={cat.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[11px] font-medium text-[#1f2421]">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Clean Single-Level Navigation Links + Light Accordions */}
              <nav aria-label="Mobile menu categories" className="divide-y divide-[#eae2da] border-t border-[#eae2da]">
                <button
                  type="button"
                  onClick={() => jumpToAnchor('#bestsellers')}
                  className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
                >
                  <span>Bestsellers</span>
                  <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                </button>

                {MOBILE_EXPANDABLE_CATS.map((group) => {
                  const isOpen = mobileAccordion === group.id;
                  const items = group.productIds
                    .map((id) => PRODUCTS.find((p) => p.id === id))
                    .filter(Boolean);
                  return (
                    <div key={group.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setMobileAccordion(isOpen ? null : group.id)}
                        className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#4a6d52] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="pb-3 pl-2 space-y-1">
                          {items.map((prod) => (
                            <button
                              key={prod.id}
                              type="button"
                              onClick={() => {
                                onOpenProduct(prod);
                                setMobileDrawerOpen(false);
                              }}
                              className="flex items-center justify-between w-full py-1.5 text-left text-xs text-[#525854] hover:text-[#4a6d52] cursor-pointer"
                            >
                              <span className="truncate pr-2">{prod.title}</span>
                              <span className="text-[11px] font-semibold text-[#4a6d52] shrink-0">
                                ₹{prod.price}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div>
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'concern'}
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'concern' ? null : 'concern')
                    }
                    className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
                  >
                    <span>Shop by Concerns</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4a6d52] transition-transform duration-200 ${
                        mobileAccordion === 'concern' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {mobileAccordion === 'concern' && (
                    <div className="pb-3 flex flex-wrap gap-1.5">
                      {CONCERNS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            if (onSelectConcern) onSelectConcern(c.id);
                            jumpToAnchor('#shop-concerns');
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#fbf9eb] border border-[#eae2da] text-[11px] font-medium text-[#1f2421] cursor-pointer"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => jumpToAnchor('#visible-results')}
                  className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
                >
                  <span>Visible Results</span>
                  <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                </button>

                <button
                  type="button"
                  onClick={() => jumpToAnchor('#ecocert-certified')}
                  className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#dbb489]" aria-hidden="true" />
                    <span>Our Standards</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                </button>
              </nav>
            </div>

            {/* Lean Pinned Drawer Footer */}
            <div className="p-3.5 bg-[#fbf9eb] border-t border-[#eae2da] grid grid-cols-2 gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenPolicy('track-order');
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white border border-[#eae2da] text-xs font-medium text-[#1f2421] cursor-pointer"
              >
                <Truck className="w-3.5 h-3.5 text-[#4a6d52]" />
                <span>Track Order</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  onOpenAccount();
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#4a6d52] text-xs font-medium text-[#fbf9eb] cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  User,
  ShoppingBag,
  X,
  ChevronDown,
  ArrowRight,
  Leaf,
  PackageCheck,
} from 'lucide-react';
import {
  PRODUCTS,
  CONCERNS,
  INGREDIENTS_SHOWCASE,
  COMBO_KITS,
} from '../data/storeData';
import { EcocertSeal } from '../components/BrandAssets';

const DESKTOP_PILL_NAV = [
  { id: 'shop-all', label: 'Shop All', anchor: '#bestsellers' },
  { id: 'hair-care', label: 'Hair Care', anchor: '#bestsellers', hasMega: true },
  { id: 'skin-body', label: 'Skin & Body', anchor: '#new-launches', hasMega: true },
  { id: 'soaps', label: 'Handmade Soaps', anchor: '#new-launches' },
  { id: 'combos', label: 'Kits & Combos', anchor: '#kits-combos' },
  { id: 'standards', label: 'Our Standards', anchor: '#ecocert-certified' },
];

const MEGA_MENUS = {
  'hair-care': {
    products: [
      { label: 'Hibiscus & Brahmi Hair Cleanser', id: 'hibiscus-brahmi-hair-cleanser' },
      { label: 'Amla & Mulethi Hair Conditioner', id: 'amla-mulethi-hair-conditioner' },
      { label: 'Complete Hair Revival Duo (Save ₹129)', anchor: '#kits-combos' },
    ],
    botanicals: [
      { label: 'Hibiscus & Brahmi', ingredientId: 'hibiscus-brahmi' },
      { label: 'Amla & Mulethi', ingredientId: 'amla-mulethi' },
    ],
    featuredRitual: {
      title: 'Complete Hair Revival Duo',
      subtitle: 'Sulphate-free botanical cleanser + conditioner • ₹899',
      image: '/images/cat-haircare.jpg',
      anchor: '#kits-combos',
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
      { label: 'Oudh & Green Tea', ingredientId: 'oudh-green-tea' },
      { label: 'Saffron & Lemon', ingredientId: 'saffron-lemon' },
      { label: 'Lavender & Neroli', ingredientId: 'lavender-neroli' },
      { label: 'Sandalwood & Turmeric', ingredientId: 'sandalwood-turmeric' },
    ],
    featuredRitual: {
      title: 'Daily Body Indulgence Kit',
      subtitle: 'Antioxidant wash + floral barrier lotion • ₹829',
      image: '/images/cat-combos.jpg',
      anchor: '#kits-combos',
    },
  },
};

const QUICK_VISUAL_CATS = [
  { id: 'hair', label: 'Hair', image: '/images/cat-haircare.jpg', bg: 'bg-[#e4ebdb]', anchor: '#bestsellers' },
  { id: 'skin', label: 'Skin', image: '/images/prod-saffron-cleanser.jpg', bg: 'bg-[#eae2da]', anchor: '#new-launches' },
  { id: 'body', label: 'Body', image: '/images/cat-bodycare.jpg', bg: 'bg-[#e4ebdb]', anchor: '#bestsellers' },
  { id: 'soaps', label: 'Soaps', image: '/images/cat-soaps.jpg', bg: 'bg-[#eae2da]', anchor: '#new-launches' },
];

/**
 * Shopify OS 2.0 Mapping: sections/header.liquid
 * - Desktop (1024px+): "Floating Botanical Pill & Mega-Shelf"
 * - Mobile (<1024px): 56px sticky bar + 90vw "Thumb-Zone Drawer + Visual Category Strip"
 */
export default function Header({
  cartCount,
  onOpenCart,
  onOpenProduct,
  onOpenPolicy,
  onOpenAccount,
  onSelectConcern,
  onSelectIngredient,
  onGoHome,
}) {
  const [activeMega, setActiveMega] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState('concern');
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
      className="sticky top-0 z-40 bg-[#fbf9eb]/95 backdrop-blur-md border-b border-[#eae2da]"
    >
      {/* Mobile Bar (56px height) */}
      <div className="lg:hidden max-w-7xl mx-auto px-3.5 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-1.5 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#e4ebdb]/60 cursor-pointer"
          >
            {/* Minimal 2-line menu trigger */}
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="8.5" x2="20" y2="8.5" />
              <line x1="4" y1="15.5" x2="15" y2="15.5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setSearchExpanded((v) => !v)}
            aria-label="Toggle search"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#e4ebdb]/60 cursor-pointer"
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
          <span className="font-editorial text-[23px] font-semibold tracking-[-0.02em] text-[#1f2421]">
            Naija <span className="font-sans text-[10px] font-medium tracking-[0.22em] uppercase">ORGANICS</span>
          </span>
        </a>

        {/* Right Cart Icon with #4a6d52 Badge */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
          className="relative w-10 h-10 -mr-1 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#e4ebdb]/60 cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5" strokeWidth={1.7} />
          <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#4a6d52] text-[#fbf9eb] text-[10px] font-semibold flex items-center justify-center">
            {cartCount}
          </span>
        </button>
      </div>

      {/* Desktop Bar (1024px+): Floating Botanical Pill & Mega-Shelf */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-6 lg:px-8 h-[76px] items-center justify-between gap-4">
        {/* Left: Melion Wordmark + Organic Leaf / COSMOS Micro-Badge */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            jumpToAnchor('#top');
          }}
          className="flex flex-col items-start shrink-0 group cursor-pointer"
          aria-label="Naija ORGANICS Home"
        >
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-editorial text-[28px] font-semibold tracking-[-0.02em] text-[#1f2421]">
              Naija
            </span>
            <span className="font-sans text-[11px] font-medium tracking-[0.26em] uppercase text-[#1f2421]">
              ORGANICS
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[9.5px] font-medium tracking-[0.12em] uppercase text-[#4a6d52] mt-1">
            <Leaf className="w-2.5 h-2.5" />
            <span>ECOCERT COSMOS</span>
          </span>
        </a>

        {/* Center: Floating Mint Green Pill Navigation */}
        <nav
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#e4ebdb] border border-[#4a6d52]/15"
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
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isOpen
                      ? 'bg-[#4a6d52] text-[#fbf9eb]'
                      : 'text-[#1f2421] hover:bg-white/70 hover:text-[#4a6d52]'
                  }`}
                >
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

        {/* Right Utilities: Search Pill, Account Icon, Forest Green Cart Pill */}
        <div className="flex items-center gap-2 shrink-0">
          {searchExpanded ? (
            <div className="relative flex items-center w-60">
              <Search className="w-3.5 h-3.5 text-[#8d7c68] absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ingredients, concerns..."
                aria-label="Search ingredients or concerns"
                className="w-full pl-8 pr-8 py-1.5 rounded-full bg-white border border-[#4a6d52]/35 text-xs text-[#1f2421] placeholder:text-[#8d7c68] focus:outline-none focus:border-[#4a6d52]"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchExpanded(false);
                  setSearchQuery('');
                }}
                aria-label="Close search"
                className="absolute right-2.5 text-[#8d7c68] hover:text-[#1f2421] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchExpanded(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52]/40 text-xs text-[#8d7c68] hover:text-[#1f2421] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#4a6d52]" />
              <span className="hidden xl:inline">Search ingredients, concerns...</span>
              <span className="xl:hidden">Search</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Customer account"
            className="w-9 h-9 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52]/40 flex items-center justify-center text-[#1f2421] hover:text-[#4a6d52] transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4a6d52] hover:bg-[#3b5842] text-[#fbf9eb] text-xs font-medium transition-colors cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Cart • {cartCount}</span>
          </button>
        </div>
      </div>

      {/* Desktop Mega-Shelf Dropdown */}
      {activeMegaData && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#fbf9eb] border-b border-[#eae2da] shadow-[0_18px_40px_rgba(31,36,33,0.08)]">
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
                    key={bot.ingredientId}
                    type="button"
                    onClick={() => {
                      if (onSelectIngredient) onSelectIngredient(bot.ingredientId);
                      jumpToAnchor('#shop-ingredients');
                    }}
                    className="px-3 py-1.5 rounded-full bg-white border border-[#eae2da] hover:border-[#4a6d52] hover:bg-[#e4ebdb]/60 text-xs font-medium text-[#1f2421] transition-colors cursor-pointer"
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
                    Featured Ritual
                  </span>
                  <h3 className="font-editorial text-lg text-[#1f2421] leading-snug">
                    {activeMegaData.featuredRitual.title}
                  </h3>
                  <p className="text-[11px] text-[#525854]">
                    {activeMegaData.featuredRitual.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToAnchor(activeMegaData.featuredRitual.anchor)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a6d52] hover:underline cursor-pointer pt-0.5"
                  >
                    <span>Shop Ritual</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Search Input Bar + Instant Results Dropdown (Shared Desktop/Mobile) */}
      {searchExpanded && (
        <div className="border-t border-[#eae2da] bg-[#fbf9eb] shadow-md">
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

      {/* Mobile Thumb-Zone Navigation Drawer (90vw) */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div
            className="fixed inset-0 bg-[#1f2421]/45 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />

          <aside className="relative w-[90vw] max-w-sm h-full bg-[#fbf9eb] shadow-2xl flex flex-col justify-between overflow-hidden">
            {/* Drawer Header */}
            <div className="px-4 h-14 flex items-center justify-between border-b border-[#eae2da] shrink-0">
              <span className="font-editorial text-xl font-semibold text-[#1f2421]">
                Naija <span className="font-sans text-[9.5px] tracking-[0.22em] uppercase">ORGANICS</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#1f2421] hover:bg-[#eae2da]/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto drawer-scroll p-4 space-y-5">
              {/* Top Quick-Visual Category Strip (4 Mini-Cards) */}
              <div className="grid grid-cols-4 gap-2">
                {QUICK_VISUAL_CATS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => jumpToAnchor(cat.anchor)}
                    className={`rounded-xl ${cat.bg} border border-[#eae2da] p-1.5 flex flex-col items-center gap-1.5 text-center cursor-pointer`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full aspect-square rounded-lg object-cover"
                    />
                    <span className="text-[11px] font-medium text-[#1f2421]">{cat.label}</span>
                  </button>
                ))}
              </div>

              {/* Accordions: Shop by Concern & Shop by Ingredient */}
              <div className="border-y border-[#eae2da] divide-y divide-[#eae2da]">
                <div className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(mobileAccordion === 'concern' ? null : 'concern')}
                    className="w-full flex items-center justify-between py-1.5 text-sm font-medium text-[#1f2421]"
                  >
                    <span>Shop by Concern</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4a6d52] transition-transform ${
                        mobileAccordion === 'concern' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'concern' && (
                    <div className="pt-2 pb-1 flex flex-wrap gap-1.5">
                      {CONCERNS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            if (onSelectConcern) onSelectConcern(c.id);
                            jumpToAnchor('#shop-concerns');
                          }}
                          className="px-3 py-1.5 rounded-full bg-white border border-[#eae2da] text-[11px] font-medium text-[#1f2421]"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(mobileAccordion === 'ingredient' ? null : 'ingredient')}
                    className="w-full flex items-center justify-between py-1.5 text-sm font-medium text-[#1f2421]"
                  >
                    <span>Shop by Ingredient</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4a6d52] transition-transform ${
                        mobileAccordion === 'ingredient' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'ingredient' && (
                    <div className="pt-2 pb-1 flex flex-wrap gap-1.5">
                      {INGREDIENTS_SHOWCASE.map((ing) => (
                        <button
                          key={ing.id}
                          type="button"
                          onClick={() => {
                            if (onSelectIngredient) onSelectIngredient(ing.id);
                            jumpToAnchor('#shop-ingredients');
                          }}
                          className="px-3 py-1.5 rounded-full bg-white border border-[#eae2da] text-[11px] font-medium text-[#1f2421]"
                        >
                          {ing.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Direct Navigation Links */}
              <ul className="space-y-1 text-sm font-medium text-[#1f2421]">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToAnchor('#kits-combos')}
                    className="w-full flex items-center justify-between py-2.5 border-b border-[#eae2da]/60"
                  >
                    <span>Kits & Combos ({COMBO_KITS.length})</span>
                    <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToAnchor('#ecocert-certified')}
                    className="w-full flex items-center justify-between py-2.5 border-b border-[#eae2da]/60"
                  >
                    <span>ECOCERT COSMOS Certification</span>
                    <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToAnchor('#journal')}
                    className="w-full flex items-center justify-between py-2.5"
                  >
                    <span>The Botanical Journal</span>
                    <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                  </button>
                </li>
              </ul>
            </div>

            {/* Pinned Drawer Footer */}
            <div className="p-4 bg-[#e4ebdb] border-t border-[#eae2da] space-y-3 shrink-0">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    onOpenPolicy('track-order');
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-white border border-[#eae2da] text-xs font-medium text-[#1f2421]"
                >
                  <PackageCheck className="w-3.5 h-3.5 text-[#4a6d52]" />
                  <span>Track Order</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    onOpenAccount();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#4a6d52] text-xs font-medium text-[#fbf9eb]"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Account</span>
                </button>
              </div>
              <div className="flex items-center justify-center gap-2 text-[10.5px] font-medium text-[#4a6d52]">
                <EcocertSeal className="w-6 h-6" tone="forest" />
                <span>ECOCERT COSMOS-Organic Certified</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

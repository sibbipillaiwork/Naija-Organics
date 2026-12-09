import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Leaf,
  Search,
  Truck,
  User,
  X,
} from 'lucide-react';
import { CONCERNS, PRODUCTS } from '../data/storeData';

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
 * Shopify OS 2.0 Mapping: snippets/mobile-nav-drawer.liquid
 * Rendered outside sticky `<header>` so `backdrop-blur` never clips `fixed inset-0` to 56px.
 */
export default function MobileNavMenu({
  isOpen,
  onClose,
  onOpenProduct,
  onOpenPolicy,
  onOpenAccount,
  onSelectConcern,
  onJumpToAnchor,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedGroup, setExpandedGroup] = useState('skin');

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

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

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1f2421]/50 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative w-[88vw] max-w-[360px] h-full bg-white shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Drawer Header */}
        <div className="px-4 h-14 flex items-center justify-between border-b border-[#eae2da] shrink-0 bg-white">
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
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full bg-[#fbf9eb] hover:bg-[#eae2da]/60 flex items-center justify-center text-[#1f2421] cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Scrollable Menu Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-5">
          {/* Quick Search Bar */}
          <div className="space-y-2">
            <div className="flex items-center rounded-xl bg-[#fbf9eb] border border-[#eae2da] focus-within:border-[#4a6d52] px-3 py-2.5">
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
              <div className="rounded-xl bg-[#fbf9eb] border border-[#eae2da] p-2 space-y-1.5 max-h-52 overflow-y-auto no-scrollbar">
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onOpenProduct(p);
                        onClose();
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
                        <p className="text-[10.5px] font-medium text-[#8d7c68]">
                          {p.volume}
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

          {/* Visual Quick-Tap Category Strip */}
          <div className="grid grid-cols-4 gap-2">
            {QUICK_VISUAL_CATS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onJumpToAnchor(cat.anchor)}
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

          {/* Primary Menu Links */}
          <nav
            aria-label="Mobile menu categories"
            className="divide-y divide-[#eae2da] border-t border-[#eae2da]"
          >
            <button
              type="button"
              onClick={() => onJumpToAnchor('#bestsellers')}
              className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
            >
              <span>Bestsellers</span>
              <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
            </button>

            {MOBILE_EXPANDABLE_CATS.map((group) => {
              const groupOpen = expandedGroup === group.id;
              const items = group.productIds
                .map((id) => PRODUCTS.find((p) => p.id === id))
                .filter(Boolean);

              return (
                <div key={group.id}>
                  <button
                    type="button"
                    aria-expanded={groupOpen}
                    onClick={() => setExpandedGroup(groupOpen ? null : group.id)}
                    className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4a6d52] transition-transform duration-200 ${
                        groupOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {groupOpen && (
                    <div className="pb-3 space-y-1.5">
                      {items.map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => {
                            onOpenProduct(prod);
                            onClose();
                          }}
                          className="flex items-center gap-2.5 w-full p-1.5 rounded-xl bg-[#fbf9eb] hover:bg-[#e4ebdb]/60 text-left cursor-pointer transition-colors"
                        >
                          <img
                            src={prod.image}
                            alt={prod.title}
                            className="w-9 h-9 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium text-[#1f2421] truncate">
                              {prod.title}
                            </p>
                            <p className="text-[10.5px] font-medium text-[#8d7c68]">
                              {prod.volume}
                            </p>
                          </div>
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
                aria-expanded={expandedGroup === 'concern'}
                onClick={() =>
                  setExpandedGroup(expandedGroup === 'concern' ? null : 'concern')
                }
                className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#1f2421] cursor-pointer"
              >
                <span>Shop by Concerns</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#4a6d52] transition-transform duration-200 ${
                    expandedGroup === 'concern' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedGroup === 'concern' && (
                <div className="pb-3 flex flex-wrap gap-1.5">
                  {CONCERNS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        if (onSelectConcern) onSelectConcern(c.id);
                        onJumpToAnchor('#shop-concerns');
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#fbf9eb] border border-[#eae2da] text-[11px] font-medium text-[#1f2421] cursor-pointer"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Pinned Thumb-Zone Action Footer */}
        <div className="p-3.5 bg-[#fbf9eb] border-t border-[#eae2da] shrink-0">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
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
                onClose();
                onOpenAccount();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#4a6d52] text-xs font-medium text-[#fbf9eb] cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { Menu, Search, User, ShoppingBag, X, ChevronDown, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, PRODUCTS } from '../data/storeData';
import { NaijaLogo } from '../components/BrandAssets';

/**
 * Shopify OS 2.0 Mapping: sections/header.liquid
 * Layout: Graffeine Tales structured single-row bar on Chalk Pastel (#fbf9eb)
 * Left: Logo | Center: Single-row nav + Mega-dropdown | Right: Search, Account, Cart
 * Mobile (<768px): Left Hamburger | Centered Logo | Right Search + Cart
 */
export default function Header({
  cartCount,
  onOpenCart,
  onSelectCategory,
  onOpenProduct,
  onOpenPolicy,
  onOpenAccount,
  onGoHome,
  onOpenEcocert,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (item, e) => {
    if (item.policyId) {
      e.preventDefault();
      onOpenPolicy(item.policyId);
      setActiveMegaMenu(null);
      setMobileMenuOpen(false);
      return;
    }
    if (item.id === 'ecocert' && onOpenEcocert) {
      e.preventDefault();
      onOpenEcocert();
      setActiveMegaMenu(null);
      setMobileMenuOpen(false);
      return;
    }
    if (item.filter) {
      e.preventDefault();
      onSelectCategory(item.filter);
    }
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
  };

  const handleMegaLinkClick = (link) => {
    if (link.productId) {
      const found = PRODUCTS.find((p) => p.id === link.productId);
      if (found) onOpenProduct(found);
    } else if (link.filter) {
      onSelectCategory(link.filter);
    } else if (link.href) {
      if (onGoHome) onGoHome(link.href);
      else {
        const target = document.querySelector(link.href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setActiveMegaMenu(null);
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = trimmedQuery
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmedQuery) ||
          p.subtitle.toLowerCase().includes(trimmedQuery) ||
          p.categoryLabel.toLowerCase().includes(trimmedQuery) ||
          p.ingredients.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const activeNavObj = NAV_ITEMS.find((n) => n.id === activeMegaMenu);

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMegaMenu(null)}
      className={`sticky top-0 z-40 bg-[#fbf9eb]/95 backdrop-blur-md border-b border-[#eae2da] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(31,36,33,0.06)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] md:h-[78px] flex items-center justify-between gap-4">
        {/* Mobile Left: Hamburger */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="w-11 h-11 -ml-2 flex items-center justify-center rounded-md text-[#1f2421] hover:bg-[#eae2da]/60 transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.7} />
          </button>
        </div>

        {/* Left (Desktop) / Center (Mobile): Approved Naija ORGANICS Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            if (onGoHome) {
              e.preventDefault();
              onGoHome('#top');
            }
          }}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#4a6d52] rounded-sm px-1 py-0.5 cursor-pointer"
          aria-label="Naija ORGANICS Home"
        >
          <NaijaLogo variant="ink" size="md" />
        </a>

        {/* Desktop Center: Single-Row Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-8" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const hasMega = Boolean(item.megaMenu);
            const isOpen = activeMegaMenu === item.id;
            return (
              <div
                key={item.id}
                className="relative py-2"
                onMouseEnter={() => setActiveMegaMenu(hasMega ? item.id : null)}
              >
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`relative inline-flex items-center gap-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer py-1 ${
                    isOpen ? 'text-[#4a6d52]' : 'text-[#1f2421] hover:text-[#4a6d52]'
                  } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-[#4a6d52] after:origin-left after:transition-transform after:duration-200 ${
                    isOpen ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasMega && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      strokeWidth={1.8}
                    />
                  )}
                </a>
              </div>
            );
          })}
        </nav>

        {/* Right: Utility Icons (Search, Account, Cart) */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle predictive search"
            aria-expanded={searchOpen}
            className="w-11 h-11 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#eae2da]/60 hover:text-[#4a6d52] transition-colors cursor-pointer"
          >
            {searchOpen ? <X className="w-5 h-5" strokeWidth={1.7} /> : <Search className="w-5 h-5" strokeWidth={1.7} />}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Customer account"
            className="hidden sm:flex w-11 h-11 items-center justify-center rounded-full text-[#1f2421] hover:bg-[#eae2da]/60 hover:text-[#4a6d52] transition-colors cursor-pointer"
          >
            <User className="w-5 h-5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative w-11 h-11 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#eae2da]/60 hover:text-[#4a6d52] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.7} />
            <span
              className={`absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold flex items-center justify-center transition-colors ${
                cartCount > 0 ? 'bg-[#4a6d52] text-[#fbf9eb]' : 'bg-[#eae2da] text-[#1f2421]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Mega-Dropdown */}
      {activeNavObj?.megaMenu && (
        <div className="hidden md:block absolute left-0 right-0 top-full bg-[#fbf9eb] border-b border-[#eae2da] shadow-[0_18px_40px_rgba(31,36,33,0.08)]">
          <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8 items-center">
            <div className="col-span-4 pr-6 border-r border-[#eae2da]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8d7c68] font-semibold mb-2">
                {activeNavObj.label}
              </p>
              <h3 className="font-editorial text-2xl text-[#1f2421] mb-2">
                {activeNavObj.megaMenu.heading}
              </h3>
              <p className="text-xs leading-relaxed text-[#525854]">
                {activeNavObj.megaMenu.description}
              </p>
            </div>

            <div className="col-span-4">
              <ul className="space-y-2.5">
                {activeNavObj.megaMenu.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleMegaLinkClick(link)}
                      className="group flex items-center justify-between w-full text-left text-sm text-[#1f2421] hover:text-[#4a6d52] py-1 transition-colors cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4">
              {activeNavObj.megaMenu.featured && (
                <button
                  type="button"
                  onClick={() => handleMegaLinkClick({ productId: activeNavObj.megaMenu.featured.productId })}
                  className="group flex items-center gap-4 w-full text-left p-3 rounded-xl bg-[#e4ebdb]/55 hover:bg-[#e4ebdb] transition-colors cursor-pointer border border-[#eae2da]"
                >
                  <img
                    src={activeNavObj.megaMenu.featured.image}
                    alt={activeNavObj.megaMenu.featured.title}
                    className="w-20 h-20 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#4a6d52] font-semibold">
                      Featured Essential
                    </span>
                    <p className="font-editorial text-lg text-[#1f2421] leading-snug mt-0.5 group-hover:text-[#4a6d52] transition-colors">
                      {activeNavObj.megaMenu.featured.title}
                    </p>
                    <p className="text-xs text-[#525854] mt-0.5">
                      {activeNavObj.megaMenu.featured.subtitle}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Predictive Search Bar Dropdown */}
      {searchOpen && (
        <div className="border-t border-[#eae2da] bg-[#fbf9eb] shadow-lg">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#8d7c68] absolute left-4 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Hibiscus, Saffron, Soap, Amla..."
                aria-label="Search Naija ORGANICS products"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#eae2da] text-sm text-[#1f2421] placeholder:text-[#8d7c68]/75 focus:outline-none focus:border-[#4a6d52]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 p-1.5 text-[#8d7c68] hover:text-[#1f2421] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {trimmedQuery && (
              <div className="mt-3 pt-3 border-t border-[#eae2da]">
                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto drawer-scroll">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          onOpenProduct(product);
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-white hover:bg-[#e4ebdb]/50 border border-[#eae2da] text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#1f2421] truncate">{product.title}</p>
                          <p className="text-[11px] text-[#525854]">
                            {product.variants[0].label} • ₹{product.variants[0].price}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center">
                    <p className="text-sm text-[#1f2421] font-medium">
                      No formulations found for “{searchQuery}”
                    </p>
                    <p className="text-xs text-[#525854] mt-1">
                      Try searching for Hibiscus, Saffron, Lavender, Chamomile, or Handmade Soap.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div
            className="fixed inset-0 bg-[#1f2421]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-[84%] max-w-xs h-full bg-[#fbf9eb] shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="px-5 h-[72px] flex items-center justify-between border-b border-[#eae2da]">
                <NaijaLogo variant="forest" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 flex items-center justify-center rounded-full text-[#1f2421] hover:bg-[#eae2da]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="px-5 py-6 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(item, e)}
                    className="flex items-center justify-between py-3.5 text-base font-medium text-[#1f2421] border-b border-[#eae2da]/70 hover:text-[#4a6d52]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#8d7c68]" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="p-5 bg-[#e4ebdb]/60 border-t border-[#eae2da] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#4a6d52] text-[#4a6d52] text-xs font-medium"
              >
                <User className="w-4 h-4" />
                <span>My Account</span>
              </button>
              <p className="text-[11px] text-center text-[#525854]">
                ECOCERT COSMOS Organic • 100% Vegan
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

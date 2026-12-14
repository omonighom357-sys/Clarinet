import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATEGORIES,
  DEFAULT_WHATSAPP_URL,
  PRODUCTS,
  Product,
  ProductCategory,
} from '../data/catalog';
import { formatNaira, getSearchSuggestions } from '../utils/cart';
import { AppRoute } from '../utils/router';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  cartCount: number;
  cartPulseKey: number;
  onOpenCart: () => void;
  cartButtonRef: React.RefObject<HTMLButtonElement | null>;
}

const NAV_ROUTES: { label: string; route: AppRoute; match: AppRoute['page'][] }[] = [
  { label: 'Home', route: { page: 'home' }, match: ['home'] },
  { label: 'Shop', route: { page: 'shop' }, match: ['shop', 'product'] },
  { label: 'Wholesale', route: { page: 'wholesale' }, match: ['wholesale'] },
  { label: 'Our Story', route: { page: 'story' }, match: ['story'] },
  { label: 'Support', route: { page: 'support' }, match: ['support'] },
];

export function Navbar({
  currentRoute,
  onNavigate,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  cartCount,
  cartPulseKey,
  onOpenCart,
  cartButtonRef,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const suggestions = getSearchSuggestions(PRODUCTS, searchQuery, 5);
  const showSuggestions = searchFocused && searchQuery.trim().length > 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onNavigate({ page: 'shop' });
  };

  const handleSelectSuggestion = (product: Product) => {
    setSearchFocused(false);
    onSearchChange(product.name);
    onNavigate({ page: 'product', productId: product.id });
  };

  return (
    <>
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#0A0A0A] px-3 py-1.5 text-center text-[11px] sm:text-xs font-medium tracking-wide text-[#F7F4ED]">
        <p className="truncate">
          Free Delivery in Lagos on orders above{' '}
          <span className="font-bold text-[#C9A86A] tabular-nums">₦20,000</span>
          <span className="mx-2 text-[#C9A86A]" aria-hidden="true">
            •
          </span>
          Nationwide Delivery
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-black/10 bg-[#F7F4ED]/88 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(10,10,10,0.08)]'
            : 'border-black/6 bg-[#F7F4ED]/95 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-2 sm:px-6 sm:py-3 lg:gap-8 lg:px-8">
          {/* Zone 1: Clean Single-Line Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            aria-label="CMF Clotet Ventures — Go to home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <img
              src="/images/cmf-logo.png"
              alt="The Claretian Missionaries (CMF) emblem"
              referrerPolicy="no-referrer"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white p-0.5 object-contain shadow-xs transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-base font-extrabold tracking-tight text-[#0A0A0A] sm:text-lg whitespace-nowrap shrink-0">
              CMF Clotet
            </span>
          </a>

          {/* Zone 2: Search + Clean Single-Line Route Navigation */}
          <div
            ref={searchBoxRef}
            className="hidden lg:flex flex-1 items-center justify-center gap-7 max-w-3xl"
          >
            <div className="relative flex-1 max-w-xs xl:max-w-sm">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
                  aria-hidden="true"
                />
                <label htmlFor="desktop-product-search" className="sr-only">
                  Search products
                </label>
                <input
                  id="desktop-product-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search soap, candles, detergent..."
                  className="w-full rounded-full border border-black/10 bg-white/95 py-2 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-500 focus:border-[#C9A86A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A86A]/25 transition-all"
                />
              </form>

              <AnimatePresence>
                {showSuggestions && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 right-0 top-full z-[70] mt-2 overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-2xl"
                    role="listbox"
                    aria-label="Live search suggestions"
                  >
                    {suggestions.length > 0 ? (
                      <ul className="divide-y divide-black/6">
                        {suggestions.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectSuggestion(item)}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#F7F4ED] cursor-pointer"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="h-10 w-10 rounded-xl bg-[#F7F4ED] object-cover shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="font-display text-sm font-bold text-[#0A0A0A] truncate">
                                  {item.name}
                                </p>
                                <p className="text-xs text-neutral-500 truncate">
                                  {item.category} · {item.variants[0]?.label}
                                </p>
                              </div>
                              <span className="font-display text-xs font-extrabold tabular-nums text-[#0A0A0A] shrink-0">
                                {formatNaira(item.variants[0]?.price ?? null)}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-4 py-3 text-xs text-neutral-500">
                        No products match “{searchQuery}”.
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav aria-label="Main navigation" className="flex items-center gap-6">
              {NAV_ROUTES.map((item) => {
                const isActive = item.match.includes(currentRoute.page);
                return (
                  <a
                    key={item.label}
                    href={`#/${item.route.page === 'home' ? '' : item.route.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative text-sm font-medium transition-colors whitespace-nowrap shrink-0 after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:bg-[#C9A86A] after:transition-all after:duration-200 ${
                      isActive
                        ? 'text-[#0A0A0A] font-semibold after:w-full'
                        : 'text-neutral-600 hover:text-[#0A0A0A] after:w-0 hover:after:w-full'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Zone 3: Cart Action + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              ref={cartButtonRef}
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'} selected`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 text-sm font-semibold text-[#0A0A0A] shadow-xs transition-all duration-200 hover:scale-[1.03] hover:border-[#C9A86A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <motion.span
                key={cartPulseKey}
                initial={cartPulseKey > 0 ? { scale: 1.45 } : false}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                data-testid="cart-count-badge"
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0A0A0A] px-1.5 text-xs font-bold tabular-nums text-white"
              >
                {cartCount}
              </motion.span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#0A0A0A] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Always-Visible Compact Mobile Search Bar */}
        <div className="border-t border-black/5 px-4 py-1.5 lg:hidden relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
              aria-hidden="true"
            />
            <label htmlFor="mobile-product-search" className="sr-only">
              Search products
            </label>
            <input
              id="mobile-product-search"
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search products, candles, detergent..."
              className="w-full rounded-full border border-black/10 bg-white py-1.5 pl-10 pr-4 text-sm text-[#0A0A0A] placeholder:text-neutral-500 focus:border-[#C9A86A] focus:outline-none"
            />
          </form>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-4 right-4 top-full z-[70] mt-1 overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-2xl">
              <ul className="divide-y divide-black/6">
                {suggestions.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectSuggestion(item)}
                      className="flex w-full items-center gap-3 px-3.5 py-2 text-left hover:bg-[#F7F4ED] cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 rounded-lg bg-[#F7F4ED] object-cover shrink-0"
                      />
                      <span className="flex-1 font-display text-xs font-bold text-[#0A0A0A] truncate">
                        {item.name}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#0A0A0A]">
                        {formatNaira(item.variants[0]?.price ?? null)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Luxury Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-black/10 bg-[#FAF8F4] px-4 py-5 lg:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ROUTES.map((item) => {
                  const isActive = item.match.includes(currentRoute.page);
                  return (
                    <a
                      key={item.label}
                      href={`#/${item.route.page === 'home' ? '' : item.route.page}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-[#0A0A0A] hover:bg-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 border-t border-black/10 pt-4">
                <p className="mb-2.5 px-1 text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                  Browse Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.id);
                        setMobileMenuOpen(false);
                        onNavigate({ page: 'shop' });
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        activeCategory === cat.id
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-white text-[#0A0A0A] border border-black/10'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-black/10">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#25D366] px-5 text-xs font-extrabold text-[#042F17]"
                >
                  Order Directly on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpDown, CheckCircle2, SearchX, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATEGORIES,
  PRODUCTS,
  Product,
  ProductCategory,
  ProductVariant,
} from './data/catalog';
import {
  CartItem,
  SortOption,
  addToCart,
  filterAndSortProducts,
  formatNaira,
  getCartTotals,
  removeFromCart,
  updateCartQuantity,
} from './utils/cart';
import { AppRoute, getRouteKey, parseRoute, serializeRoute } from './utils/router';
import { useScrollAnimations } from './utils/useScrollAnimations';
import { LuxuryCursor } from './components/LuxuryCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ProductCard } from './components/ProductCard';
import { DealsSection } from './components/DealsSection';
import { PriceListSection } from './components/PriceListSection';
import { BenefitsAndImpact } from './components/BenefitsAndImpact';
import { StoryAndGallery } from './components/StoryAndGallery';
import { TestimonialsAndQuotes } from './components/TestimonialsAndQuotes';
import { FinalCTAAndFooter } from './components/FinalCTAAndFooter';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { StoryPage } from './pages/StoryPage';
import { WholesalePage } from './pages/WholesalePage';
import { SupportPage } from './pages/SupportPage';

const CART_STORAGE_KEY = 'cmf_clotet_cart_v1';
const WISHLIST_STORAGE_KEY = 'cmf_clotet_wishlist_v1';

interface FlyingProduct {
  id: number;
  image: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? parseRoute(window.location.hash, window.location.pathname)
      : { page: 'home' }
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [showWishlistOnly, setShowWishlistOnly] = useState<boolean>(false);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [cartPulseKey, setCartPulseKey] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [flyingItems, setFlyingItems] = useState<FlyingProduct[]>([]);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    variant: ProductVariant | null;
  }>({ product: null, variant: null });

  const routeKey = getRouteKey(route);
  useScrollAnimations(appRef, routeKey);

  // Sync browser back/forward and hash changes
  useEffect(() => {
    const onLocationChange = () => {
      const next = parseRoute(window.location.hash, window.location.pathname);
      setRoute(next);
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  // Scroll restoration or anchor scroll on route transition
  useEffect(() => {
    if (route.page === 'home' && route.anchor) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(route.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const navigateTo = useCallback((nextRoute: AppRoute) => {
    const serialized = serializeRoute(nextRoute);
    if (typeof window !== 'undefined' && window.location.hash !== serialized) {
      window.location.hash = serialized;
    }
    setRoute(nextRoute);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const { totalCount, subtotal } = useMemo(() => getCartTotals(cart), [cart]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, activeCategory, searchQuery, sortOption),
    [activeCategory, searchQuery, sortOption]
  );

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const launchFlyToCart = (image: string, sourceEl?: HTMLElement | null) => {
    if (
      !sourceEl ||
      !cartButtonRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = cartButtonRef.current.getBoundingClientRect();

    if (srcRect.width === 0 || dstRect.width === 0) return;

    const id = Date.now() + Math.random();
    const flying: FlyingProduct = {
      id,
      image,
      fromX: srcRect.left + srcRect.width / 2 - 32,
      fromY: srcRect.top + srcRect.height / 2 - 32,
      toX: dstRect.left + dstRect.width / 2 - 12,
      toY: dstRect.top + dstRect.height / 2 - 12,
    };

    setFlyingItems((prev) => [...prev, flying]);
    window.setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== id));
    }, 650);
  };

  const handleAddToCart = (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    sourceEl?: HTMLElement | null
  ) => {
    launchFlyToCart(product.image, sourceEl);
    setCart((prev) => addToCart(prev, product, variant, quantity));
    setCartPulseKey((k) => k + 1);
    const msg = `Added ${product.name} (${variant.label}) × ${quantity}`;
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2400);
  };

  const handleOpenDetail = useCallback(
    (productId: string) => {
      navigateTo({ page: 'product', productId });
    },
    [navigateTo]
  );

  const handleQuickView = (product: Product, variant: ProductVariant) => {
    setQuickViewState({ product, variant });
  };

  return (
    <div ref={appRef} className="min-h-screen bg-[#F7F4ED] text-[#0A0A0A]">
      <LuxuryCursor />
      <Preloader />

      <Navbar
        currentRoute={route}
        onNavigate={navigateTo}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        cartCount={totalCount}
        cartPulseKey={cartPulseKey}
        onOpenCart={() => setCartOpen(true)}
        cartButtonRef={cartButtonRef}
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {route.page === 'home' && (
              <>
                <Hero onNavigate={navigateTo} />

                <MarqueeStrip />

                {/* Categories + Featured Products Grid */}
                <section
                  id="products"
                  data-reveal-section
                  className="bg-[#F7F4ED] py-12 sm:py-20"
                >
                  <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                          The Clotet &amp; Candela Range
                        </p>
                        <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl text-balance">
                          Home Care &amp;{' '}
                          <span className="italic text-[#8C6B32]">Devotional Essentials</span>
                        </h2>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 self-start lg:self-end shrink-0">
                        <button
                          type="button"
                          onClick={() => navigateTo({ page: 'shop' })}
                          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/12 bg-white px-4 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#C9A86A] hover:text-[#8C6B32] cursor-pointer"
                        >
                          <span>Full Catalog View</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <div className="relative z-20 flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 shadow-xs">
                          <ArrowUpDown
                            className="h-4 w-4 text-[#8C6B32] shrink-0"
                            aria-hidden="true"
                          />
                          <label
                            htmlFor="product-sort"
                            className="text-xs font-semibold text-neutral-500 whitespace-nowrap"
                          >
                            Sort:
                          </label>
                          <select
                            id="product-sort"
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                            className="bg-transparent pr-2 text-xs sm:text-sm font-bold text-[#0A0A0A] focus:outline-none cursor-pointer"
                          >
                            <option value="featured">Featured Order</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Sticky Category Filter Bar */}
                    <div className="sticky top-[92px] lg:top-[64px] z-30 mt-7 -mx-4 px-4 sm:mx-0 sm:px-0">
                      <div
                        className="no-scrollbar flex items-center gap-2 overflow-x-auto rounded-2xl border border-black/6 bg-[#F7F4ED]/92 px-3 py-2.5 backdrop-blur-lg shadow-[0_8px_24px_-12px_rgba(10,10,10,0.08)]"
                        role="tablist"
                        aria-label="Product categories"
                      >
                        {CATEGORIES.map((cat) => {
                          const isSelected = activeCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setActiveCategory(cat.id)}
                              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-200 hover:scale-[1.03] whitespace-nowrap shrink-0 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0A0A0A] text-white shadow-sm'
                                  : 'bg-white text-[#0A0A0A] border border-black/8 hover:border-[#C9A86A] hover:bg-[#C9A86A]/15'
                              }`}
                            >
                              <span>{cat.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {filteredProducts.length > 0 ? (
                      <div
                        data-testid="product-grid"
                        data-reveal-stagger
                        className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
                      >
                        {filteredProducts.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            isWishlisted={wishlistIds.includes(product.id)}
                            onToggleWishlist={toggleWishlist}
                            onAddToCart={handleAddToCart}
                            onQuickView={handleQuickView}
                            onOpenDetail={handleOpenDetail}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="mt-10 flex flex-col items-center justify-center rounded-[24px] bg-white px-6 py-16 text-center shadow-xs">
                        <SearchX className="h-10 w-10 text-[#8C6B32]" aria-hidden="true" />
                        <h3 className="mt-4 font-display text-xl font-bold text-[#0A0A0A]">
                          No matching products found
                        </h3>
                        <p className="mt-2 max-w-md text-sm text-neutral-600">
                          Try clearing your search or switching back to All Products to browse the
                          full Clotet &amp; Candela Claret collection.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setActiveCategory('All');
                          }}
                          className="mt-6 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                        >
                          Reset Filters
                        </button>
                      </div>
                    )}
                  </div>
                </section>

                <DealsSection
                  onAddToCart={handleAddToCart}
                  onQuickView={handleQuickView}
                  onOpenDetail={handleOpenDetail}
                />

                <PriceListSection
                  cart={cart}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={(key, delta) =>
                    setCart((prev) => updateCartQuantity(prev, key, delta))
                  }
                />

                <BenefitsAndImpact />

                <StoryAndGallery onNavigate={navigateTo} />

                <TestimonialsAndQuotes />
              </>
            )}

            {route.page === 'shop' && (
              <ShopPage
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortOption={sortOption}
                onSortChange={setSortOption}
                showWishlistOnly={showWishlistOnly}
                onToggleWishlistOnly={() => setShowWishlistOnly((w) => !w)}
                wishlistIds={wishlistIds}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
                onNavigate={navigateTo}
              />
            )}

            {route.page === 'product' && (
              <ProductDetailPage
                productId={route.productId}
                wishlistIds={wishlistIds}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
                onNavigate={navigateTo}
              />
            )}

            {route.page === 'story' && <StoryPage onNavigate={navigateTo} />}

            {route.page === 'wholesale' && (
              <WholesalePage
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={(key, delta) =>
                  setCart((prev) => updateCartQuantity(prev, key, delta))
                }
              />
            )}

            {route.page === 'support' && <SupportPage onNavigate={navigateTo} />}
          </motion.div>
        </AnimatePresence>

        <FinalCTAAndFooter
          onNavigate={navigateTo}
          onSelectCategory={setActiveCategory}
          hasMobileCartBar={totalCount > 0}
        />
      </main>

      <ProductModal
        product={quickViewState.product}
        initialVariant={quickViewState.variant}
        onClose={() => setQuickViewState({ product: null, variant: null })}
        onAddToCart={(p, v, q) => handleAddToCart(p, v, q)}
        onOpenDetail={handleOpenDetail}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={(key, delta) =>
          setCart((prev) => updateCartQuantity(prev, key, delta))
        }
        onRemoveItem={(key) => setCart((prev) => removeFromCart(prev, key))}
        onClearCart={() => setCart([])}
      />

      {/* Flying Product Image Portal */}
      <div className="pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
        {flyingItems.map((item) => (
          <motion.img
            key={item.id}
            src={item.image}
            alt=""
            initial={{
              x: item.fromX,
              y: item.fromY,
              width: 68,
              height: 68,
              opacity: 0.95,
              scale: 1,
            }}
            animate={{
              x: item.toX,
              y: item.toY,
              width: 24,
              height: 24,
              opacity: 0.2,
              scale: 0.45,
            }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 rounded-2xl object-cover shadow-2xl ring-2 ring-[#C9A86A]"
          />
        ))}
      </div>

      {/* Desktop Cart Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="hidden md:flex fixed bottom-20 right-5 z-50 items-center gap-3 rounded-full bg-[#0A0A0A] px-5 py-3 text-xs font-bold text-white shadow-xl"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="h-4 w-4 text-[#C9A86A] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setCartOpen(true);
              }}
              className="ml-1 text-[#C9A86A] underline underline-offset-2 hover:text-white cursor-pointer"
            >
              View Cart
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom "View Cart" Bar when cart has items */}
      <AnimatePresence>
        {totalCount > 0 && !cartOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-testid="mobile-sticky-cart-bar"
            className="fixed inset-x-3 bottom-3 z-40 md:hidden"
          >
            <div className="flex items-center justify-between gap-3 rounded-full bg-[#0A0A0A] px-4 py-2.5 text-white shadow-[0_16px_40px_rgba(10,10,10,0.38)] ring-1 ring-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A86A] font-display text-xs font-extrabold tabular-nums text-[#0A0A0A] shrink-0">
                  {totalCount}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-neutral-300 leading-tight">Cart Subtotal</p>
                  <p className="font-display text-sm font-extrabold tabular-nums text-white truncate">
                    {formatNaira(subtotal)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#C9A86A] px-5 text-xs font-extrabold text-[#0A0A0A] shadow-xs transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Cart</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { ArrowUpDown, Heart, SearchX } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  Product,
  ProductCategory,
  ProductVariant,
} from '../data/catalog';
import { SortOption, filterAndSortProducts } from '../utils/cart';
import { AppRoute } from '../utils/router';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  showWishlistOnly: boolean;
  onToggleWishlistOnly: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    sourceEl?: HTMLElement | null
  ) => void;
  onQuickView: (product: Product, variant: ProductVariant) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ShopPage({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  showWishlistOnly,
  onToggleWishlistOnly,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigate,
}: ShopPageProps) {
  const baseProducts = filterAndSortProducts(
    PRODUCTS,
    activeCategory,
    searchQuery,
    sortOption
  );
  const displayedProducts = showWishlistOnly
    ? baseProducts.filter((p) => wishlistIds.includes(p.id))
    : baseProducts;

  return (
    <div className="bg-[#F7F4ED] min-h-screen">
      {/* Dark Architectural Page Header */}
      <section className="bg-[#0A0A0A] py-12 sm:py-16 text-[#F7F4ED]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A86A]">
                Complete Catalogue
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-6xl text-balance">
                Home Care &amp; <span className="italic text-[#C9A86A]">Devotional Essentials</span>
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'wholesale' })}
                className="rounded-full border border-[#C9A86A]/40 bg-white/5 px-5 py-2.5 text-xs font-bold text-[#C9A86A] transition-colors hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
              >
                Wholesale &amp; Price List
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters, Wishlist Toggle & Product Grid */}
      <section className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-600 tabular-nums">
            Showing {displayedProducts.length}{' '}
            {displayedProducts.length === 1 ? 'product' : 'products'}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleWishlistOnly}
              aria-pressed={showWishlistOnly}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                showWishlistOnly
                  ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                  : 'border-black/12 bg-white text-[#0A0A0A] hover:border-[#C9A86A]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  showWishlistOnly ? 'fill-[#C9A86A] text-[#C9A86A]' : ''
                }`}
                aria-hidden="true"
              />
              <span>Saved ({wishlistIds.length})</span>
            </button>

            <div className="relative z-20 flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 shadow-xs">
              <ArrowUpDown className="h-4 w-4 text-[#8C6B32] shrink-0" aria-hidden="true" />
              <label
                htmlFor="shop-page-sort"
                className="text-xs font-semibold text-neutral-500 whitespace-nowrap"
              >
                Sort:
              </label>
              <select
                id="shop-page-sort"
                value={sortOption}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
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
        <div className="sticky top-[92px] lg:top-[64px] z-30 mt-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto rounded-2xl border border-black/6 bg-[#F7F4ED]/92 px-3 py-2.5 backdrop-blur-lg shadow-[0_8px_24px_-12px_rgba(10,10,10,0.08)]"
            role="tablist"
            aria-label="Shop categories"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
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

        {displayedProducts.length > 0 ? (
          <div
            data-testid="shop-product-grid"
            data-reveal-stagger
            className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
          >
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onOpenDetail={(id) => onNavigate({ page: 'product', productId: id })}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-[24px] bg-white px-6 py-16 text-center shadow-xs">
            <SearchX className="h-10 w-10 text-[#8C6B32]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-[#0A0A0A]">
              No matching products found
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-600">
              Try clearing your search or saved filter to browse the complete Clotet &amp; Candela
              Claret catalogue.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('All');
                if (showWishlistOnly) onToggleWishlistOnly();
              }}
              className="mt-6 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

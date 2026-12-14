import { useRef, useState } from 'react';
import { Check, Eye, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product, ProductVariant } from '../data/catalog';
import { formatNaira } from '../utils/cart';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    sourceEl?: HTMLElement | null
  ) => void;
  onQuickView: (product: Product, selectedVariant: ProductVariant) => void;
  onOpenDetail: (productId: string) => void;
}

function getBadgeStyle(badge: Product['badge']): string {
  switch (badge) {
    case 'Best Seller':
      return 'bg-[#C9A86A] text-[#0A0A0A]';
    case 'Hot':
      return 'bg-[#DC2626] text-white';
    case 'New':
      return 'bg-[#15803D] text-white';
    case '-20% Bundle':
      return 'bg-[#0A0A0A] text-white';
    case 'Signature':
      return 'bg-[#0A0A0A] text-[#C9A86A]';
    default:
      return 'bg-[#0A0A0A] text-white';
  }
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onOpenDetail,
}: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    if (!selectedVariant) return;
    onAddToCart(product, selectedVariant, quantity, imageContainerRef.current);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1000);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 3.2, ry: x * 3.2 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      data-stagger-item
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease'
            : 'transform 0.1s linear, box-shadow 0.3s ease',
      }}
      className="group flex flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-3.5 sm:p-5 shadow-[0_8px_28px_-12px_rgba(10,10,10,0.07)] hover:shadow-[0_26px_54px_-16px_rgba(10,10,10,0.16)]"
    >
      <div>
        {/* Product Image Container */}
        <div
          ref={imageContainerRef}
          data-cursor="view"
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#FAF8F4]"
        >
          <a
            href={`#/product/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenDetail(product.id);
            }}
            aria-label={`View full details for ${product.name}`}
            className="block h-full w-full"
          >
            {!imgError ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.07]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF8F4] p-4 text-center">
                <ShoppingBag className="h-8 w-8 text-[#8C6B32]" aria-hidden="true" />
                <span className="mt-2 font-display text-xs font-bold text-[#0A0A0A]">
                  {product.name}
                </span>
              </div>
            )}
          </a>

          {product.badge && (
            <span
              className={`pointer-events-none absolute left-2 top-2 sm:left-2.5 sm:top-2.5 rounded-md px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-bold tracking-wide shadow-xs ${getBadgeStyle(
                product.badge
              )}`}
            >
              {product.badge === '-20% Bundle' ? '-20%' : product.badge}
            </span>
          )}

          {/* Top-right Actions */}
          <div className="absolute right-2 top-2 sm:right-2.5 sm:top-2.5 flex flex-col sm:flex-row items-center gap-1 sm:gap-1.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={isWishlisted}
              aria-label={
                isWishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 cursor-pointer ${
                isWishlisted
                  ? 'bg-white text-[#DC2626]'
                  : 'bg-white/92 text-[#0A0A0A] hover:bg-white'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 transition-colors ${
                  isWishlisted ? 'fill-[#DC2626] text-[#DC2626]' : ''
                }`}
                aria-hidden="true"
              />
            </motion.button>

            <button
              type="button"
              onClick={() => onQuickView(product, selectedVariant)}
              aria-label={`Quick view ${product.name}`}
              className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/92 text-[#0A0A0A] opacity-95 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-[#C9A86A] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="mt-3.5 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-medium text-neutral-500">
          <span className="uppercase tracking-wider">{product.category}</span>
          <span className="inline-flex items-center gap-1 tabular-nums text-[#0A0A0A]">
            <Star className="h-3.5 w-3.5 fill-[#C9A86A] text-[#C9A86A]" aria-hidden="true" />
            <span className="font-semibold">{product.rating.toFixed(1)}</span>
            <span className="hidden sm:inline text-neutral-400">({product.reviewCount})</span>
          </span>
        </div>

        {/* Product Name & Tabular Price */}
        <div className="mt-1.5 flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3 min-h-[3.25rem] sm:min-h-[2.75rem]">
          <h3 className="min-w-0 font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#0A0A0A] leading-snug line-clamp-2">
            <a
              href={`#/product/${product.id}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenDetail(product.id);
              }}
              className="text-left hover:text-[#8C6B32] transition-colors"
            >
              {product.name}
            </a>
          </h3>
          <div className="flex items-baseline gap-1.5 sm:flex-col sm:items-end sm:gap-0 shrink-0">
            <span
              className={`font-display font-extrabold tabular-nums whitespace-nowrap ${
                selectedVariant?.price === null
                  ? 'text-xs sm:text-sm text-[#8C6B32]'
                  : 'text-sm sm:text-base text-[#0A0A0A]'
              }`}
            >
              {formatNaira(selectedVariant?.price ?? null)}
            </span>
            {selectedVariant?.compareAtPrice && (
              <span className="text-[11px] tabular-nums text-neutral-400 line-through whitespace-nowrap">
                {formatNaira(selectedVariant.compareAtPrice)}
              </span>
            )}
          </div>
        </div>

        <p className="mt-1 text-xs font-semibold text-[#8C6B32] line-clamp-1">{product.tagline}</p>
        <p className="mt-1.5 hidden sm:line-clamp-2 text-xs leading-relaxed text-neutral-600">
          {product.description}
        </p>

        {/* Variant Switcher */}
        <div
          className="mt-3 flex flex-wrap gap-1.5"
          role="group"
          aria-label={`${product.name} size`}
        >
          {product.variants.map((variant) => {
            const isSelected = variant.id === selectedVariant?.id;
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedVariantId(variant.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-[#F7F4ED] text-neutral-700 hover:bg-[#E7E2D8]'
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity Stepper + Full-Width Black Pill CTA */}
      <div className="mt-4 flex flex-col gap-2 pt-3 border-t border-black/6">
        <div className="flex h-9 items-center justify-between rounded-full border border-black/10 bg-[#FAF8F4] px-2.5">
          <span className="text-[11px] font-semibold text-neutral-500 pl-1">Qty</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={`Decrease ${product.name} quantity`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0A0A0A] transition-colors hover:bg-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[1.5rem] text-center text-xs font-bold tabular-nums text-[#0A0A0A]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label={`Increase ${product.name} quantity`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0A0A0A] transition-colors hover:bg-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} ${selectedVariant?.label ?? ''} to cart`}
          className={`inline-flex h-12 min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-4 text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
            justAdded
              ? 'bg-[#15803D] text-white scale-[1.02]'
              : 'bg-[#0A0A0A] text-white hover:scale-[1.02] hover:bg-[#C9A86A] hover:text-[#0A0A0A]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added ✓</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

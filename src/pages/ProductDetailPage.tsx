import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  GALLERY_PHOTOS,
  PRODUCTS,
  Product,
  ProductVariant,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { formatNaira } from '../utils/cart';
import { AppRoute } from '../utils/router';
import { ProductCard } from '../components/ProductCard';
import { MagneticButton } from '../components/MagneticButton';

interface ProductDetailPageProps {
  productId: string;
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

export function ProductDetailPage({
  productId,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onNavigate,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<'craft' | 'delivery' | 'wholesale'>('craft');
  const heroMediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedVariantId(product.variants[0]?.id ?? '');
    setQuantity(1);
    setActivePhotoIndex(0);
  }, [product]);

  const variant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const isWishlisted = wishlistIds.includes(product.id);

  // Authentic secondary imagery tied directly to this range / Claret Plaza production
  const secondaryPhotos = [
    { src: product.image, caption: product.imageAlt },
    {
      src: GALLERY_PHOTOS[6].image,
      caption: GALLERY_PHOTOS[6].caption,
    },
    {
      src: GALLERY_PHOTOS[0].image,
      caption: GALLERY_PHOTOS[0].caption,
    },
  ];

  const activePhoto = secondaryPhotos[activePhotoIndex] ?? secondaryPhotos[0];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 4);

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello CMF Clotet Ventures! I would like to order ${product.name} (${variant.label}) × ${quantity}.`
  )}`;

  const handleAdd = () => {
    onAddToCart(product, variant, quantity, heroMediaRef.current);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="bg-[#F7F4ED]">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-black/8 bg-[#FAF8F4]">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop' })}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:text-[#8C6B32] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Collection</span>
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs text-neutral-500">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }}
              className="hover:text-[#0A0A0A]"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="#/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'shop' });
              }}
              className="hover:text-[#0A0A0A]"
            >
              {product.category}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0A0A0A]">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Split Flagship Purchase Experience */}
      <section className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left: Studio Media Frame + Thumbnails */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              ref={heroMediaRef}
              className="relative overflow-hidden rounded-[28px] border border-black/6 bg-white p-3 sm:p-5 shadow-[0_24px_64px_-22px_rgba(10,10,10,0.12)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#FAF8F4]">
                <motion.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0.7, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover"
                />

                {product.badge && (
                  <span className="absolute left-3.5 top-3.5 rounded-md bg-[#0A0A0A] px-3 py-1 text-xs font-bold tracking-wide text-[#C9A86A]">
                    {product.badge}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-pressed={isWishlisted}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0A0A0A] shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? 'fill-[#DC2626] text-[#DC2626]' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-2.5">
                  {secondaryPhotos.map((photo, idx) => (
                    <button
                      key={photo.src + idx}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`View gallery photo ${idx + 1}`}
                      className={`h-14 w-16 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                        idx === activePhotoIndex
                          ? 'border-[#C9A86A] shadow-sm'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <p className="hidden sm:block text-xs text-neutral-500 text-right max-w-xs truncate">
                  {activePhoto.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5">
            <div className="rounded-[28px] border border-black/6 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(10,10,10,0.08)]">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                <span className="uppercase tracking-widest text-[#8C6B32] font-bold">
                  {product.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#0A0A0A]">
                  <Star className="h-3.5 w-3.5 fill-[#C9A86A] text-[#C9A86A]" aria-hidden="true" />
                  <span className="font-bold tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="text-neutral-400">({product.reviewCount} reviews)</span>
                </span>
              </div>

              <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#0A0A0A] leading-[1.08]">
                {product.name}
              </h1>
              <p className="mt-2 text-sm font-semibold text-[#8C6B32]">{product.tagline}</p>

              <div className="mt-5 flex items-baseline gap-3 border-b border-black/8 pb-5">
                <span className="font-display text-3xl font-extrabold tabular-nums text-[#0A0A0A]">
                  {formatNaira(variant.price)}
                </span>
                {variant.compareAtPrice && (
                  <span className="text-base tabular-nums text-neutral-400 line-through">
                    {formatNaira(variant.compareAtPrice)}
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm sm:text-base leading-[1.65] text-neutral-700">
                {product.description}
              </p>

              {/* Size / Pack Picker */}
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Select Pack Size
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const active = v.id === variant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0A0A0A] text-white shadow-sm'
                            : 'bg-[#F7F4ED] text-[#0A0A0A] hover:bg-[#E7E2D8]'
                        }`}
                      >
                        {v.label} — {formatNaira(v.price)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Purchase Controls */}
              <div className="mt-7 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 items-center rounded-full border border-black/12 bg-[#FAF8F4] px-2">
                    <button
                      type="button"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-9 text-center text-sm font-extrabold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <MagneticButton className="flex-1">
                    <button
                      type="button"
                      onClick={handleAdd}
                      className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-all duration-200 cursor-pointer ${
                        justAdded
                          ? 'bg-[#15803D] text-white'
                          : 'bg-[#0A0A0A] text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Added to Cart ✓</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] transition-all hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order Directly on WhatsApp</span>
                </a>
              </div>

              {/* Clean Disclosure Specs */}
              <div className="mt-7 divide-y divide-black/8 border-t border-black/8">
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === 'craft' ? 'delivery' : 'craft')}
                    className="flex w-full items-center justify-between py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#0A0A0A] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#8C6B32]" aria-hidden="true" />
                      Formulation &amp; Claretian Integrity
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openFaq === 'craft' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === 'craft' && (
                    <p className="pb-4 text-xs leading-relaxed text-neutral-600">
                      Crafted by CMF Clotet Ventures under the CMF West Nigeria Delegation in
                      Lagos. Every purchase directly sustains formation, ministry, and parish
                      community outreach across Nigeria.
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === 'delivery' ? 'craft' : 'delivery')}
                    className="flex w-full items-center justify-between py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#0A0A0A] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Truck className="h-4 w-4 text-[#8C6B32]" aria-hidden="true" />
                      Delivery &amp; Payment Options
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openFaq === 'delivery' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === 'delivery' && (
                    <p className="pb-4 text-xs leading-relaxed text-neutral-600">
                      Free delivery in Lagos on orders above ₦20,000. Nationwide dispatch within
                      2–5 business days from Claret Plaza, Ojodu Berger. Pay on Delivery (Lagos) or
                      Bank Transfer accepted.
                    </p>
                  )}
                </div>

                <div className="pt-3.5 flex items-center justify-between text-xs">
                  <span className="text-neutral-500">Ordering cartons for a parish or store?</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'wholesale' })}
                    className="font-bold text-[#8C6B32] underline underline-offset-4 hover:text-[#0A0A0A] cursor-pointer"
                  >
                    View Wholesale Rates
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 sm:mt-24 border-t border-black/10 pt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0A0A0A]">
                More from Clotet &amp; Candela Claret
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop' })}
              className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] underline underline-offset-4 hover:text-[#8C6B32] cursor-pointer whitespace-nowrap"
            >
              All Products
            </button>
          </div>

          <div
            data-reveal-stagger
            className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
          >
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onOpenDetail={(id) => onNavigate({ page: 'product', productId: id })}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

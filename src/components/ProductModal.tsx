import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Product, ProductVariant, WHATSAPP_NUMBER } from '../data/catalog';
import { formatNaira } from '../utils/cart';

interface ProductModalProps {
  product: Product | null;
  initialVariant: ProductVariant | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  onOpenDetail: (productId: string) => void;
}

export function ProductModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
  onOpenDetail,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(initialVariant?.id ?? product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product, initialVariant]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  const variant =
    product?.variants.find((v) => v.id === selectedVariantId) ?? product?.variants[0];

  const whatsappDirectUrl = product
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello CMF Clotet Ventures! I would like to order ${product.name} (${variant?.label ?? ''}) × ${quantity}.`
      )}`
    : '#';

  return (
    <AnimatePresence>
      {product && variant && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close quick view backdrop"
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-testid="quickview-modal"
            className="relative z-10 flex w-full max-w-3xl max-h-[86dvh] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
          >
            {/* Always-pinned Top-Right X Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product quick view"
              title="Close (Esc)"
              data-testid="quickview-close-x"
              className="absolute right-3.5 top-3.5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0A] text-white shadow-lg ring-2 ring-white/95 transition-all duration-200 hover:scale-105 hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              data-lenis-prevent
              className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto md:grid-cols-2"
            >
              <div className="flex items-center justify-center bg-[#F7F4ED] p-4 sm:p-5">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] max-h-[210px] w-full rounded-[16px] object-cover shadow-sm md:max-h-none"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex items-center gap-2 pr-10 text-xs font-medium text-neutral-500">
                    <span className="uppercase tracking-wider">{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#0A0A0A]">
                      <Star className="h-3.5 w-3.5 fill-[#C9A86A] text-[#C9A86A]" aria-hidden="true" />
                      <span className="font-semibold tabular-nums">{product.rating.toFixed(1)}</span>
                      <span className="text-neutral-400">({product.reviewCount} reviews)</span>
                    </span>
                  </div>

                  <h2
                    id="quickview-title"
                    className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]"
                  >
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#8C6B32]">{product.tagline}</p>

                  <div className="mt-3 sm:mt-4 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold tabular-nums text-[#0A0A0A]">
                      {formatNaira(variant.price)}
                    </span>
                    {variant.compareAtPrice && (
                      <span className="text-sm tabular-nums text-neutral-400 line-through">
                        {formatNaira(variant.compareAtPrice)}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-neutral-600">
                    {product.description}
                  </p>

                  <div className="mt-4 sm:mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Select Size / Pack
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.variants.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariantId(v.id)}
                          className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            v.id === variant.id
                              ? 'bg-[#0A0A0A] text-white'
                              : 'bg-[#F7F4ED] text-[#0A0A0A] hover:bg-[#E7E2D8]'
                          }`}
                        >
                          {v.label} — {formatNaira(v.price)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-black/10 pt-4 sm:pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-black/10 bg-[#F7F4ED] px-2 py-1">
                      <button
                        type="button"
                        disabled={quantity <= 1}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white disabled:opacity-40 cursor-pointer"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-bold tabular-nums">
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

                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product, variant, quantity);
                        onClose();
                      }}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] transition-all duration-200 hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Order Directly on WhatsApp</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDetail(product.id);
                      }}
                      className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-black/15 bg-white px-3 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#C9A86A] hover:bg-[#F7F4ED] cursor-pointer"
                    >
                      <span>Full Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-transparent px-3 text-xs font-bold text-neutral-600 transition-colors hover:bg-[#F7F4ED] hover:text-[#0A0A0A] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

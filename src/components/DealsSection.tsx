import { useEffect, useRef, useState } from 'react';
import { Check, Clock, ShoppingBag, Star } from 'lucide-react';
import { PRODUCTS, Product, ProductVariant } from '../data/catalog';
import { formatCountdown, formatNaira, getSecondsUntilMidnight } from '../utils/cart';

interface DealsSectionProps {
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    sourceEl?: HTMLElement | null
  ) => void;
  onQuickView: (product: Product, variant: ProductVariant) => void;
  onOpenDetail?: (productId: string) => void;
}

export function DealsSection({
  onAddToCart,
  onQuickView,
  onOpenDetail,
}: DealsSectionProps) {
  const bundleProduct = PRODUCTS.find((p) => p.id === 'complete-home-bundle');
  const secondaryDeals = PRODUCTS.filter(
    (p) => p.isDeal && p.id !== 'complete-home-bundle'
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(() => getSecondsUntilMidnight());
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const bundleImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft(getSecondsUntilMidnight());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = formatCountdown(secondsLeft);

  const handleDealAdd = (
    product: Product,
    variant: ProductVariant,
    sourceEl?: HTMLElement | null
  ) => {
    onAddToCart(product, variant, 1, sourceEl);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1000);
  };

  return (
    <section
      id="deals"
      data-reveal-section
      className="bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
              Deals &amp; New Arrivals
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl text-balance">
              Curated Value Packs &amp; <span className="italic text-[#8C6B32]">Fresh Releases</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.6] text-neutral-600">
            Save 20% on our 5-item Complete Home Care Bundle or pick up our newest 500ml and
            family-size formats.
          </p>
        </div>

        {/* Horizontal Featured Bundle Card on Desktop */}
        {bundleProduct && (
          <article className="group relative mt-10 grid grid-cols-1 overflow-hidden rounded-[24px] border border-black/6 bg-[#F7F4ED] shadow-[0_12px_40px_-14px_rgba(10,10,10,0.08)] transition-all duration-300 hover:shadow-[0_24px_56px_-14px_rgba(10,10,10,0.14)] lg:grid-cols-12">
            <div
              ref={bundleImgRef}
              className="relative aspect-[3/2] lg:aspect-auto lg:col-span-6 overflow-hidden bg-white flex items-center justify-center p-2 sm:p-4"
            >
              <img
                data-parallax-img
                src={bundleProduct.image}
                alt={bundleProduct.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8A6D3B]">
                    {bundleProduct.variants[0].label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#0A0A0A]">
                    <Star className="h-3.5 w-3.5 fill-[#C9A86A] text-[#C9A86A]" aria-hidden="true" />
                    {bundleProduct.rating.toFixed(1)} ({bundleProduct.reviewCount})
                  </span>
                </div>

                <h3 className="mt-3 font-editorial text-2xl font-semibold tracking-tight text-[#0A0A0A] sm:text-4xl">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDetail
                        ? onOpenDetail(bundleProduct.id)
                        : onQuickView(bundleProduct, bundleProduct.variants[0])
                    }
                    className="text-left hover:text-[#8C6B32] transition-colors cursor-pointer"
                  >
                    {bundleProduct.name}
                  </button>
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-[1.6] text-neutral-700">
                  {bundleProduct.description}
                </p>

                {/* Live Deal Countdown Timer */}
                <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-black/8 bg-white px-4 py-3">
                  <Clock className="h-4 w-4 text-[#A68344] shrink-0" aria-hidden="true" />
                  <div className="flex items-center gap-2 text-xs font-semibold text-neutral-600">
                    <span>Today&apos;s bundle rate ends in</span>
                    <span
                      data-testid="deal-countdown"
                      className="font-display text-sm font-extrabold tabular-nums text-[#0A0A0A]"
                    >
                      {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl font-extrabold tabular-nums text-[#0A0A0A]">
                    {formatNaira(bundleProduct.variants[0].price)}
                  </span>
                  {bundleProduct.variants[0].compareAtPrice && (
                    <span className="text-base tabular-nums text-neutral-400 line-through">
                      {formatNaira(bundleProduct.variants[0].compareAtPrice)}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleDealAdd(
                      bundleProduct,
                      bundleProduct.variants[0],
                      bundleImgRef.current
                    )
                  }
                  className={`inline-flex h-12 min-h-[48px] items-center justify-center gap-2 rounded-full px-8 text-sm font-bold transition-all duration-200 cursor-pointer ${
                    addedIds[bundleProduct.id]
                      ? 'bg-[#15803D] text-white scale-[1.02]'
                      : 'bg-[#0A0A0A] text-white hover:scale-[1.03] hover:bg-[#C9A86A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {addedIds[bundleProduct.id] ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added ✓</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add Bundle to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Fresh Releases Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {secondaryDeals.map((product) => {
            const dealVariant = product.variants[product.variants.length - 1];
            const isAdded = Boolean(addedIds[product.id]);
            const badgeStyle =
              product.badge === 'Hot'
                ? 'bg-[#DC2626] text-white'
                : product.badge === 'New'
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#0A0A0A] text-white';

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-[24px] border border-black/6 bg-[#F7F4ED] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(10,10,10,0.14)]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-white">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                    />
                    {product.badge && (
                      <span
                        className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-[11px] font-bold tracking-wide ${badgeStyle}`}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-neutral-500">
                    <span>{dealVariant.label}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0A0A0A]">
                      <Star className="h-3.5 w-3.5 fill-[#C9A86A] text-[#C9A86A]" aria-hidden="true" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0A0A0A]">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDetail
                          ? onOpenDetail(product.id)
                          : onQuickView(product, dealVariant)
                      }
                      className="text-left hover:text-[#8C6B32] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/10">
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-display text-xl font-extrabold tabular-nums text-[#0A0A0A]">
                      {formatNaira(dealVariant.price)}
                    </span>
                    {dealVariant.compareAtPrice && (
                      <span className="text-xs tabular-nums text-neutral-400 line-through">
                        {formatNaira(dealVariant.compareAtPrice)}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) =>
                      handleDealAdd(
                        product,
                        dealVariant,
                        e.currentTarget.closest('article') as HTMLElement | null
                      )
                    }
                    className={`inline-flex h-12 min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isAdded
                        ? 'bg-[#15803D] text-white scale-[1.02]'
                        : 'bg-[#0A0A0A] text-white hover:scale-[1.03] hover:bg-[#C9A86A] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added ✓</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Deal to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

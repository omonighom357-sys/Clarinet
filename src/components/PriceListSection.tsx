import { MessageCircle, Minus, Plus } from 'lucide-react';
import {
  DEFAULT_WHATSAPP_URL,
  PRICE_LIST,
  PRODUCTS,
  PriceListItem,
  Product,
  ProductVariant,
} from '../data/catalog';
import { CartItem, formatNaira, getCartItemKey } from '../utils/cart';

interface PriceListSectionProps {
  cart: CartItem[];
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    sourceEl?: HTMLElement | null
  ) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
}

export function PriceListSection({
  cart,
  onAddToCart,
  onUpdateQuantity,
}: PriceListSectionProps) {
  const handleQuickAdd = (row: PriceListItem, sourceEl?: HTMLElement | null) => {
    const product = PRODUCTS.find((p) => p.id === row.productId);
    const variant = product?.variants.find((v) => v.id === row.variantId);
    if (product && variant) {
      onAddToCart(product, variant, 1, sourceEl);
    }
  };

  return (
    <section
      id="prices"
      data-reveal-section
      className="bg-[#F7F4ED] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
              Price List
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl text-balance">
              Honest Pricing, <span className="italic text-[#8C6B32]">Published Openly</span>
            </h2>
          </div>
          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] transition-all duration-200 hover:scale-[1.03] hover:bg-[#20BD5A] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask for Wholesale Rates</span>
          </a>
        </div>

        {/* Premium Price Table with Sticky Header & Alternating Rows */}
        <div className="mt-10 overflow-hidden rounded-[24px] border border-black/6 bg-white shadow-[0_12px_36px_-12px_rgba(10,10,10,0.08)]">
          <div data-lenis-prevent className="max-h-[540px] overflow-x-auto overflow-y-auto">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-[#0A0A0A] text-white">
                <tr>
                  <th
                    scope="col"
                    className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider sm:px-8"
                  >
                    Product
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-display text-xs font-bold uppercase tracking-wider"
                  >
                    Pack Size
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 text-right font-display text-xs font-bold uppercase tracking-wider"
                  >
                    Unit Price
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-right font-display text-xs font-bold uppercase tracking-wider sm:px-8"
                  >
                    Order
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6">
                {PRICE_LIST.map((item) => {
                  const key = getCartItemKey(item.productId, item.variantId);
                  const cartItem = cart.find((c) => c.key === key);
                  const qty = cartItem?.quantity ?? 0;

                  return (
                    <tr
                      key={item.id}
                      className="odd:bg-white even:bg-[#F8F6F1]/70 transition-colors hover:bg-[#C9A86A]/10"
                    >
                      <td className="px-5 py-4 sm:px-8">
                        <p className="font-display text-sm sm:text-base font-bold text-[#0A0A0A]">
                          {item.name}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-xs sm:text-sm font-medium text-neutral-600 whitespace-nowrap">
                        {item.size}
                      </td>
                      <td className="px-4 py-4 text-right font-display text-sm sm:text-base font-extrabold tabular-nums text-[#0A0A0A] whitespace-nowrap">
                        {formatNaira(item.price)}
                      </td>
                      <td className="px-5 py-4 text-right sm:px-8">
                        {qty > 0 ? (
                          <div className="inline-flex h-9 items-center rounded-full border border-black/15 bg-white px-1.5 shadow-xs">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(key, -1)}
                              aria-label={`Decrease ${item.name} ${item.size} quantity`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F8F6F1] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span
                              data-testid={`pricelist-qty-${item.id}`}
                              className="min-w-[1.5rem] text-center text-xs font-extrabold tabular-nums text-[#0A0A0A]"
                            >
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(key, 1)}
                              aria-label={`Increase ${item.name} ${item.size} quantity`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#F8F6F1] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => handleQuickAdd(item, e.currentTarget)}
                            aria-label={`Add ${item.name} ${item.size} to cart`}
                            className="inline-flex h-9 items-center gap-1 rounded-full bg-[#0A0A0A] px-4 text-xs font-bold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

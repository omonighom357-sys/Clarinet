import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CartItem,
  CheckoutForm,
  OrderReceipt,
  buildWhatsAppOrderUrl,
  formatNaira,
  generateOrderNumber,
  getCartTotals,
  getDeliveryEstimate,
  validateCheckoutForm,
} from '../utils/cart';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: CheckoutForm = {
  fullName: '',
  phone: '',
  address: '',
  cityState: '',
  orderType: 'Retail',
  paymentMethod: 'Pay on Delivery',
  notes: '',
};

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [form, setForm] = useState<CheckoutForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const { totalCount, subtotal, hasQuoteItems } = getCartTotals(items);
  const delivery = getDeliveryEstimate(subtotal, form.cityState);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [open, items.length, step]);

  const handleClose = () => {
    if (step === 'receipt') {
      setStep('cart');
      setReceipt(null);
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newReceipt: OrderReceipt = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customer: { ...form },
      items: [...items],
      subtotal,
      hasQuoteItems,
    };

    setReceipt(newReceipt);
    setErrors({});
    setStep('receipt');
    onClearCart();
  };

  const whatsappCartUrl = buildWhatsAppOrderUrl(items);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart and checkout"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Back to cart"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F8F6F1] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                    {step === 'cart'
                      ? 'Your Cart'
                      : step === 'checkout'
                        ? 'Delivery Checkout'
                        : 'Order Request Prepared'}
                  </h2>
                  {step === 'cart' && (
                    <p className="text-xs text-neutral-500 tabular-nums">
                      {totalCount} {totalCount === 1 ? 'item' : 'items'}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F4ED] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Delivery Threshold & Estimate Bar */}
            {step === 'cart' && items.length > 0 && (
              <div className="border-b border-black/8 bg-[#F7F4ED] px-6 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                  <Truck className="h-4 w-4 text-[#A68344] shrink-0" aria-hidden="true" />
                  {delivery.isFreeLagos ? (
                    <span className="text-[#15803D]">
                      FREE Lagos delivery unlocked on this order!
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="tabular-nums text-[#8A6D3B]">
                        {formatNaira(delivery.remainingForFreeLagos)}
                      </strong>{' '}
                      more for FREE Lagos delivery
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className="h-full rounded-full bg-[#C9A86A] transition-all duration-500"
                    style={{ width: `${delivery.progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F6F1] text-[#A68344]">
                        <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <p className="mt-4 font-display text-base font-bold text-[#0A0A0A]">
                        Your cart is empty
                      </p>
                      <p className="mt-1.5 max-w-xs text-sm text-neutral-500">
                        Add Clotet home care products or Candela Claret candles, then complete
                        checkout or order on WhatsApp.
                      </p>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="mt-6 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                      >
                        Browse Products
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-black/8">
                      {items.map((item) => (
                        <li key={item.key} className="flex gap-4 py-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-18 w-18 rounded-xl bg-[#F8F6F1] object-cover shrink-0"
                          />
                          <div className="flex flex-1 flex-col justify-between min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="font-display text-sm font-bold text-[#0A0A0A] truncate">
                                  {item.name}
                                </p>
                                <p className="text-xs text-neutral-500">{item.variantLabel}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remove ${item.name} ${item.variantLabel}`}
                                className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-black/10 bg-[#F8F6F1] px-1.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.key, -1)}
                                  aria-label={`Decrease ${item.name} quantity`}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-white cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" aria-hidden="true" />
                                </button>
                                <span className="min-w-6 text-center text-xs font-bold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.key, 1)}
                                  aria-label={`Increase ${item.name} quantity`}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-white cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>

                              <span className="font-display text-sm font-extrabold tabular-nums text-[#0A0A0A]">
                                {item.unitPrice === null
                                  ? 'On request'
                                  : formatNaira(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Adaeze Nwosu"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 08068781383"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      Delivery Street Address *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Street, House/Parish No., Landmark"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      City &amp; State *
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={form.cityState}
                      onChange={(e) => setForm({ ...form, cityState: e.target.value })}
                      placeholder="e.g. Ojodu Berger, Lagos"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                    {errors.cityState && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.cityState}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="checkout-type"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Order Type
                      </label>
                      <select
                        id="checkout-type"
                        value={form.orderType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            orderType: e.target.value as CheckoutForm['orderType'],
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      >
                        <option value="Retail">Retail</option>
                        <option value="Wholesale">Wholesale</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-payment"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Payment
                      </label>
                      <select
                        id="checkout-payment"
                        value={form.paymentMethod}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            paymentMethod: e.target.value as CheckoutForm['paymentMethod'],
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      >
                        <option value="Pay on Delivery">Pay on Delivery</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      Delivery Notes (Optional)
                    </label>
                    <textarea
                      id="checkout-notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Preferred delivery window or bulk inquiry notes"
                      className="mt-1.5 w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>
                </form>
              )}

              {step === 'receipt' && receipt && (
                <div className="space-y-5">
                  <div className="rounded-[20px] bg-[#F7F4ED] p-5 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D]" aria-hidden="true" />
                    <p className="mt-3 font-display text-xl font-extrabold text-[#0A0A0A]">
                      Order {receipt.orderNumber} Prepared
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Prepared on {receipt.createdAt} · Tap below to send directly to Claret Plaza
                      via WhatsApp for dispatch confirmation
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-black/10 p-4 text-sm space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Customer &amp; Delivery
                    </p>
                    <p className="font-semibold text-[#0A0A0A]">{receipt.customer.fullName}</p>
                    <p className="text-neutral-600">{receipt.customer.phone}</p>
                    <p className="text-neutral-600">
                      {receipt.customer.address}, {receipt.customer.cityState}
                    </p>
                    <p className="text-xs text-[#8A6D3B] font-semibold">
                      {receipt.customer.orderType} · {receipt.customer.paymentMethod}
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-black/10 p-4 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Items Ordered
                    </p>
                    {receipt.items.map((item) => (
                      <div key={item.key} className="flex justify-between text-xs">
                        <span className="text-neutral-700">
                          {item.name} ({item.variantLabel}) × {item.quantity}
                        </span>
                        <span className="font-bold tabular-nums text-[#0A0A0A]">
                          {item.unitPrice === null
                            ? 'On request'
                            : formatNaira(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between border-t border-black/10 pt-2 font-display text-sm font-extrabold">
                      <span>Subtotal</span>
                      <span className="tabular-nums">{formatNaira(receipt.subtotal)}</span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppOrderUrl(
                      receipt.items,
                      receipt.customer,
                      receipt.orderNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] hover:bg-[#20BD5A] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Order Confirmation via WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {step === 'cart' && items.length > 0 && (
              <div className="border-t border-black/10 bg-[#F8F6F1] px-6 py-5 space-y-3">
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-neutral-600">Subtotal</span>
                    <span className="font-display text-2xl font-extrabold tabular-nums text-[#0A0A0A]">
                      {formatNaira(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 text-xs text-neutral-600">
                    <span className="whitespace-nowrap shrink-0">Delivery Estimate</span>
                    <span className="font-semibold text-right text-[#0A0A0A]">{delivery.estimateLabel}</span>
                  </div>
                </div>
                {hasQuoteItems && (
                  <p className="text-xs text-[#8A6D3B]">
                    Includes item(s) priced on request — team will confirm total on WhatsApp or call.
                  </p>
                )}

                <a
                  href={whatsappCartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Checkout on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#0A0A0A] px-6 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                >
                  Pay on Delivery / Bank Transfer Form
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="border-t border-black/10 bg-[#F8F6F1] px-6 py-4 space-y-2.5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-neutral-600">Order Total</span>
                  <span className="font-display text-xl font-extrabold tabular-nums text-[#0A0A0A]">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="checkout-form"
                  className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A0A0A] px-6 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

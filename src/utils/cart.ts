import { Product, ProductCategory, ProductVariant, WHATSAPP_NUMBER } from '../data/catalog';

export interface CartItem {
  key: string; // `${productId}__${variantId}`
  productId: string;
  name: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number | null;
  quantity: number;
  image: string;
}

export interface CheckoutForm {
  fullName: string;
  phone: string;
  address: string;
  cityState: string;
  orderType: 'Retail' | 'Wholesale';
  paymentMethod: 'Pay on Delivery' | 'Bank Transfer';
  notes: string;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customer: CheckoutForm;
  items: CartItem[];
  subtotal: number;
  hasQuoteItems: boolean;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function formatNaira(amount: number | null): string {
  if (amount === null) return 'On request';
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getCartItemKey(productId: string, variantId: string): string {
  return `${productId}__${variantId}`;
}

export function addToCart(
  items: CartItem[],
  product: Product,
  variant: ProductVariant,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const key = getCartItemKey(product.id, variant.id);
  const existing = items.find((item) => item.key === key);

  if (existing) {
    return items.map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      name: product.name,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      quantity: safeQty,
      image: product.image,
    },
  ];
}

export function updateCartQuantity(items: CartItem[], key: string, delta: number): CartItem[] {
  return items
    .map((item) => {
      if (item.key !== key) return item;
      const nextQty = item.quantity + delta;
      return nextQty <= 0 ? null : { ...item, quantity: nextQty };
    })
    .filter((item): item is CartItem => item !== null);
}

export function removeFromCart(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function getCartTotals(items: CartItem[]): {
  totalCount: number;
  subtotal: number;
  hasQuoteItems: boolean;
} {
  let totalCount = 0;
  let subtotal = 0;
  let hasQuoteItems = false;

  for (const item of items) {
    totalCount += item.quantity;
    if (item.unitPrice === null) {
      hasQuoteItems = true;
    } else {
      subtotal += item.unitPrice * item.quantity;
    }
  }

  return { totalCount, subtotal, hasQuoteItems };
}

export function filterAndSortProducts(
  products: Product[],
  category: ProductCategory,
  searchQuery: string,
  sort: SortOption
): Product[] {
  const query = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;
    return (
      product.name.toLowerCase().includes(query) ||
      product.tagline.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.variants.some((v) => v.label.toLowerCase().includes(query))
    );
  });

  const sorted = [...filtered];
  if (sort === 'price-asc') {
    sorted.sort((a, b) => {
      const pa = a.variants[0]?.price ?? Number.MAX_SAFE_INTEGER;
      const pb = b.variants[0]?.price ?? Number.MAX_SAFE_INTEGER;
      return pa - pb;
    });
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => {
      const pa = a.variants[0]?.price ?? -1;
      const pb = b.variants[0]?.price ?? -1;
      return pb - pa;
    });
  } else if (sort === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  }

  return sorted;
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customer?: Partial<CheckoutForm>,
  orderNumber?: string
): string {
  if (items.length === 0) {
    const msg =
      "Hello CMF Clotet Ventures. I visited your website and I'm interested in your products. Please assist me.";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  const { subtotal, hasQuoteItems } = getCartTotals(items);
  const lines: string[] = [
    orderNumber
      ? `Hello CMF Clotet Ventures! Order Reference: *${orderNumber}*`
      : 'Hello CMF Clotet Ventures! I would like to place an order:',
    '',
    '*Order Items:*',
  ];

  for (const item of items) {
    const linePrice =
      item.unitPrice === null
        ? 'On request'
        : formatNaira(item.unitPrice * item.quantity);
    lines.push(`• ${item.name} (${item.variantLabel}) × ${item.quantity} — ${linePrice}`);
  }

  lines.push('');
  lines.push(
    `*Subtotal:* ${formatNaira(subtotal)}${hasQuoteItems ? ' (+ quote items)' : ''}`
  );

  if (customer?.fullName || customer?.phone || customer?.address) {
    lines.push('');
    lines.push('*Customer Details:*');
    if (customer.fullName) lines.push(`Name: ${customer.fullName}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.address) lines.push(`Address: ${customer.address}${customer.cityState ? `, ${customer.cityState}` : ''}`);
    if (customer.orderType) lines.push(`Order Type: ${customer.orderType}`);
    if (customer.paymentMethod) lines.push(`Payment: ${customer.paymentMethod}`);
    if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function validateCheckoutForm(form: CheckoutForm): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!form.address.trim() || form.address.trim().length < 5) {
    errors.address = 'Please enter your delivery street address.';
  }
  if (!form.cityState.trim() || form.cityState.trim().length < 2) {
    errors.cityState = 'Please enter your city and state.';
  }
  return errors;
}

export function generateOrderNumber(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `CMF-${num}`;
}

export const FREE_LAGOS_DELIVERY_THRESHOLD = 20000;

export function getDeliveryEstimate(
  subtotal: number,
  cityState = ''
): {
  isFreeLagos: boolean;
  remainingForFreeLagos: number;
  progressPercent: number;
  estimateLabel: string;
} {
  const isFreeLagos = subtotal >= FREE_LAGOS_DELIVERY_THRESHOLD;
  const remainingForFreeLagos = Math.max(0, FREE_LAGOS_DELIVERY_THRESHOLD - subtotal);
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_LAGOS_DELIVERY_THRESHOLD) * 100)
  );
  const normalizedLocation = cityState.trim().toLowerCase();
  const isLagos = !normalizedLocation || normalizedLocation.includes('lagos');
  const estimateLabel = isFreeLagos
    ? 'FREE Lagos Delivery unlocked · Est. 24–48 hrs'
    : isLagos
      ? 'Lagos Delivery (1–2 business days) · Free above ₦20,000'
      : 'Nationwide Delivery (2–5 business days from Lagos)';

  return {
    isFreeLagos,
    remainingForFreeLagos,
    progressPercent,
    estimateLabel,
  };
}

export function getSearchSuggestions(
  products: Product[],
  query: string,
  limit = 5
): Product[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.tagline.toLowerCase().includes(trimmed) ||
        p.variants.some((v) => v.label.toLowerCase().includes(trimmed))
    )
    .slice(0, limit);
}

export function getSecondsUntilMidnight(now = new Date()): number {
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
}

export function formatCountdown(totalSeconds: number): {
  hours: string;
  minutes: string;
  seconds: string;
} {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  return {
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
  };
}


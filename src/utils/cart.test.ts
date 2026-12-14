import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addToCart,
  buildWhatsAppOrderUrl,
  filterAndSortProducts,
  formatCountdown,
  formatNaira,
  getCartTotals,
  getDeliveryEstimate,
  getSearchSuggestions,
  removeFromCart,
  updateCartQuantity,
  validateCheckoutForm,
} from './cart';

test('formatNaira formats currency and on-request prices cleanly', () => {
  assert.equal(formatNaira(2000), '₦2,000');
  assert.equal(formatNaira(350), '₦350');
  assert.equal(formatNaira(null), 'On request');
});

test('addToCart, updateCartQuantity, and getCartTotals calculate accurately across variants', () => {
  const detergent = PRODUCTS.find((p) => p.id === 'detergent')!;
  const candles = PRODUCTS.find((p) => p.id === 'candela-claret-candles')!;
  const plasticVariant = detergent.variants.find((v) => v.id === '850g-plastic')!;
  const sachetVariant = detergent.variants.find((v) => v.id === '180g-sachet')!;

  let cart = addToCart([], detergent, plasticVariant, 2);
  cart = addToCart(cart, detergent, sachetVariant, 1);
  cart = addToCart(cart, candles, candles.variants[0], 3);

  assert.equal(cart.length, 3);

  const totals = getCartTotals(cart);
  assert.equal(totals.totalCount, 6);
  assert.equal(totals.subtotal, 5350);
  assert.equal(totals.hasQuoteItems, true);

  cart = updateCartQuantity(cart, `${detergent.id}__850g-plastic`, -1);
  assert.equal(getCartTotals(cart).subtotal, 2850);

  cart = removeFromCart(cart, `${candles.id}__pack`);
  assert.equal(getCartTotals(cart).hasQuoteItems, false);
});

test('filterAndSortProducts filters by category, search query, and sorts prices', () => {
  const candles = filterAndSortProducts(PRODUCTS, 'Candles', '', 'featured');
  assert.equal(candles.length, 1);
  assert.equal(candles[0].id, 'candela-claret-candles');

  const searched = filterAndSortProducts(PRODUCTS, 'All', 'air', 'featured');
  assert.equal(searched.some((p) => p.id === 'air-freshener'), true);

  const sortedAsc = filterAndSortProducts(PRODUCTS, 'All', '', 'price-asc');
  assert.equal(sortedAsc[0].variants[0].price, 350);
});

test('buildWhatsAppOrderUrl encodes itemized cart summary and customer details', () => {
  const cleaner = PRODUCTS.find((p) => p.id === 'toilet-cleaner')!;
  const cart = addToCart([], cleaner, cleaner.variants[0], 2);
  const url = buildWhatsAppOrderUrl(
    cart,
    {
      fullName: 'Adaeze Nwosu',
      phone: '08012345678',
      address: '14 Allen Avenue',
      cityState: 'Ikeja, Lagos',
      orderType: 'Retail',
      paymentMethod: 'Pay on Delivery',
    },
    'CMF-482910'
  );

  assert.match(url, /^https:\/\/wa\.me\/2348068781383\?text=/);
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /CMF-482910/);
  assert.match(decoded, /Toilet Cleaner \(500ml\) × 2 — ₦4,000/);
  assert.match(decoded, /Adaeze Nwosu/);
});

test('validateCheckoutForm enforces required delivery fields', () => {
  const invalid = validateCheckoutForm({
    fullName: 'A',
    phone: '123',
    address: 'No',
    cityState: '',
    orderType: 'Retail',
    paymentMethod: 'Pay on Delivery',
    notes: '',
  });
  assert.equal(Object.keys(invalid).length, 4);

  const valid = validateCheckoutForm({
    fullName: 'Chidi Obi',
    phone: '08068781383',
    address: 'Claret Plaza, Ojodu Berger',
    cityState: 'Lagos',
    orderType: 'Wholesale',
    paymentMethod: 'Bank Transfer',
    notes: '',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('getDeliveryEstimate tracks free Lagos threshold, suggestions, and countdown formatting', () => {
  const below = getDeliveryEstimate(12500, 'Lagos');
  assert.equal(below.isFreeLagos, false);
  assert.equal(below.remainingForFreeLagos, 7500);

  const free = getDeliveryEstimate(22000, 'Lagos');
  assert.equal(free.isFreeLagos, true);
  assert.equal(free.remainingForFreeLagos, 0);
  assert.equal(free.progressPercent, 100);

  const suggestions = getSearchSuggestions(PRODUCTS, 'candle', 5);
  assert.equal(suggestions.length, 1);
  assert.equal(suggestions[0].id, 'candela-claret-candles');

  assert.deepEqual(formatCountdown(3665), {
    hours: '01',
    minutes: '01',
    seconds: '05',
  });
});


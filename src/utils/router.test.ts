import test from 'node:test';
import assert from 'node:assert/strict';
import { getRouteKey, parseRoute, serializeRoute } from './router';

test('parseRoute resolves flagship multi-page hash routes and product deep links', () => {
  assert.deepEqual(parseRoute(''), { page: 'home' });
  assert.deepEqual(parseRoute('#/'), { page: 'home' });
  assert.deepEqual(parseRoute('#/shop'), { page: 'shop' });
  assert.deepEqual(parseRoute('#/product/toilet-cleaner'), {
    page: 'product',
    productId: 'toilet-cleaner',
  });
  assert.deepEqual(parseRoute('#/story'), { page: 'story' });
  assert.deepEqual(parseRoute('#/wholesale'), { page: 'wholesale' });
  assert.deepEqual(parseRoute('#/support'), { page: 'support' });
});

test('parseRoute preserves legacy home section anchors and path fallbacks', () => {
  assert.deepEqual(parseRoute('#products'), { page: 'home', anchor: 'products' });
  assert.deepEqual(parseRoute('#deals'), { page: 'home', anchor: 'deals' });
  assert.deepEqual(parseRoute('', '/product/detergent'), {
    page: 'product',
    productId: 'detergent',
  });
});

test('serializeRoute and getRouteKey round-trip routes cleanly', () => {
  assert.equal(serializeRoute({ page: 'home' }), '#/');
  assert.equal(serializeRoute({ page: 'home', anchor: 'products' }), '#products');
  assert.equal(serializeRoute({ page: 'shop' }), '#/shop');
  assert.equal(
    serializeRoute({ page: 'product', productId: 'candela-claret-candles' }),
    '#/product/candela-claret-candles'
  );
  assert.equal(
    getRouteKey({ page: 'product', productId: 'air-freshener' }),
    'product:air-freshener'
  );
});

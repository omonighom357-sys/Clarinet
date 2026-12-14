export type AppRoute =
  | { page: 'home'; anchor?: string }
  | { page: 'shop' }
  | { page: 'product'; productId: string }
  | { page: 'story' }
  | { page: 'wholesale' }
  | { page: 'support' };

const HOME_ANCHORS = new Set(['home', 'products', 'deals', 'prices', 'why-us', 'gallery', 'reviews', 'contact']);

export function parseRoute(hash: string, pathname = '/'): AppRoute {
  const cleanHash = (hash || '').trim();

  // Hash-based multi-page routes: #/, #/shop, #/product/<id>, #/story, #/wholesale, #/support
  if (cleanHash.startsWith('#/')) {
    const raw = cleanHash.slice(2).split('?')[0].replace(/\/+$/, '');
    if (!raw) return { page: 'home' };
    const parts = raw.split('/').filter(Boolean);
    const head = parts[0]?.toLowerCase();

    if (head === 'shop' || head === 'catalog') return { page: 'shop' };
    if (head === 'product' && parts[1]) {
      return { page: 'product', productId: decodeURIComponent(parts[1]) };
    }
    if (head === 'story' || head === 'mission') return { page: 'story' };
    if (head === 'wholesale' || head === 'prices') return { page: 'wholesale' };
    if (head === 'support' || head === 'returns' || head === 'contact') return { page: 'support' };
    return { page: 'home' };
  }

  // Legacy/in-page section anchors (#products, #deals, #prices, #story, #contact)
  if (cleanHash.startsWith('#') && cleanHash.length > 1) {
    const anchor = cleanHash.slice(1).toLowerCase();
    if (HOME_ANCHORS.has(anchor)) {
      return { page: 'home', anchor };
    }
  }

  // Fallback check if opened via clean pathname directly
  const cleanPath = (pathname || '/').replace(/\/+$/, '');
  if (cleanPath && cleanPath !== '/') {
    const parts = cleanPath.split('/').filter(Boolean);
    const head = parts[0]?.toLowerCase();
    if (head === 'shop' || head === 'catalog') return { page: 'shop' };
    if (head === 'product' && parts[1]) {
      return { page: 'product', productId: decodeURIComponent(parts[1]) };
    }
    if (head === 'story' || head === 'mission') return { page: 'story' };
    if (head === 'wholesale' || head === 'prices') return { page: 'wholesale' };
    if (head === 'support' || head === 'returns' || head === 'contact') return { page: 'support' };
  }

  return { page: 'home' };
}

export function serializeRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return route.anchor ? `#${route.anchor}` : '#/';
    case 'shop':
      return '#/shop';
    case 'product':
      return `#/product/${encodeURIComponent(route.productId)}`;
    case 'story':
      return '#/story';
    case 'wholesale':
      return '#/wholesale';
    case 'support':
      return '#/support';
  }
}

export function getRouteKey(route: AppRoute): string {
  return route.page === 'product' ? `product:${route.productId}` : route.page;
}

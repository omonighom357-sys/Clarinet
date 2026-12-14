export type ProductCategory =
  | 'All'
  | 'Home Care'
  | 'Laundry'
  | 'Fragrance'
  | 'Auto Care'
  | 'Candles'
  | 'Water';

export interface ProductVariant {
  id: string;
  label: string;
  price: number | null; // null => "On request"
  compareAtPrice?: number;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<ProductCategory, 'All'>;
  image: string;
  imageAlt: string;
  rating: number;
  reviewCount: number;
  badge?: 'Best Seller' | 'Hot' | 'New' | 'Signature' | '-20% Bundle';
  variants: ProductVariant[];
  featured?: boolean;
  isDeal?: boolean;
}

export interface PriceListItem {
  id: string;
  productId: string;
  variantId: string;
  name: string;
  size: string;
  price: number;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  productId?: string;
}

export interface JourneyMilestone {
  id: string;
  era: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  caption: string;
}

export interface QuoteItem {
  id: string;
  label: string;
  source: string;
  quote: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  product: string;
  comment: string;
}

export const WHATSAPP_NUMBER = '2348068781383';
export const WHATSAPP_DISPLAY = '08068781383';
export const PHONE_PRIMARY = '09067721646';
export const PHONE_PRIMARY_HREF = 'tel:+2349067721646';
export const PHONE_SECONDARY = '08068781383';
export const PHONE_SECONDARY_HREF = 'tel:+2348068781383';
export const EMAIL_ADDRESS = 'cmfclotetventures@gmail.com';
export const WEBSITE_URL = 'https://cmfclotetventures.com.ng';
export const OUTLET_ADDRESS = 'Claret Plaza, Yakoyo Bus-Stop, Ojodu Berger, Lagos, Nigeria';
export const DEFAULT_WHATSAPP_URL =
  'https://wa.me/2348068781383?text=Hello%20CMF%20Clotet%20Ventures.%20I%20visited%20your%20website%20and%20I%27m%20interested%20in%20your%20products.%20Please%20assist%20me.';

export const CATEGORIES: { id: ProductCategory; label: string; countLabel: string }[] = [
  { id: 'All', label: 'All Products', countLabel: 'Complete Catalog' },
  { id: 'Home Care', label: 'Home Care', countLabel: 'Kitchen & Bath' },
  { id: 'Laundry', label: 'Laundry', countLabel: 'Detergent & Bars' },
  { id: 'Fragrance', label: 'Fragrance', countLabel: 'Room Sprays' },
  { id: 'Auto Care', label: 'Auto Care', countLabel: 'Showroom Gloss' },
  { id: 'Candles', label: 'Candles', countLabel: 'Candela Claret' },
  { id: 'Water', label: 'Sachet Water', countLabel: 'Pure Hydration' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'range',
    title: 'Complete Clotet Home Care Range',
    subtitle: 'Produced & packaged by CMF Clotet Ventures in Lagos',
    image: '/assets/aistudio/IMG-20261214-WA0939_9ef921d7.jpg',
    alt: 'The Complete Home Care Range',
  },
  {
    id: 'toilet',
    title: 'Clotet Toilet Cleaner 500ml',
    subtitle: 'Powerful Clean. Total Freshness. — ₦2,000',
    image: '/images/toilet-wash.png',
    alt: 'Clotet Toilet Wash 500ml bottles in a shrink-wrapped three pack',
    productId: 'toilet-cleaner',
  },
  {
    id: 'dish',
    title: 'Clotet Dishwash Liquid Soap',
    subtitle: 'Tough on Grease. Gentle on Hands. — ₦1,500',
    image: '/images/dish-wash.png',
    alt: 'Clotet Liquid Dish Wash bottles on a kitchen counter',
    productId: 'dishwash-liquid-soap',
  },
  {
    id: 'hand',
    title: 'Multipurpose Liquid Soap',
    subtitle: 'Clean Hands. Healthy Home. — ₦1,500',
    image: '/images/hand-wash.png',
    alt: 'Clotet multipurpose liquid soap bottles with gold pumps',
    productId: 'multipurpose-liquid-soap',
  },
  {
    id: 'candles',
    title: 'Candela Claret Candles',
    subtitle: 'Light of Faith. Hope that Never Fades.',
    image: '/images/candles.png',
    alt: 'Candela Claret white devotional candles in a labelled pack',
    productId: 'candela-claret-candles',
  },
  {
    id: 'outlet',
    title: 'Claret Plaza Retail Outlet',
    subtitle: 'Yakoyo Bus-Stop, Ojodu Berger, Lagos',
    image: '/images/story-staff-storefront.jpg',
    alt: 'The pioneer Clotet Ventures staff outside the Claret Plaza outlet',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'toilet-cleaner',
    name: 'Toilet Cleaner',
    tagline: 'Powerful Clean. Total Freshness.',
    description:
      'Thick formula that clings, lifts stains and leaves the bowl hygienically fresh.',
    category: 'Home Care',
    image: '/images/toilet-wash.png',
    imageAlt: 'Clotet Toilet Wash 500ml bottles in a shrink-wrapped three pack',
    rating: 4.9,
    reviewCount: 128,
    badge: 'Best Seller',
    featured: true,
    variants: [{ id: '500ml', label: '500ml', price: 2000 }],
  },
  {
    id: 'dishwash-liquid-soap',
    name: 'Dishwash Liquid Soap',
    tagline: 'Tough on Grease. Gentle on Hands.',
    description:
      'Concentrated dishwash that cuts through oil fast while staying kind to your skin.',
    category: 'Home Care',
    image: '/images/dish-wash.png',
    imageAlt: 'Clotet Liquid Dish Wash bottles on a kitchen counter',
    rating: 4.9,
    reviewCount: 114,
    badge: 'Best Seller',
    featured: true,
    variants: [{ id: '1l', label: '1 Litre', price: 1500 }],
  },
  {
    id: 'multipurpose-liquid-soap',
    name: 'Multipurpose Liquid Soap',
    tagline: 'Clean Hands. Healthy Home.',
    description:
      'A versatile liquid soap for hands, surfaces and everyday household cleaning.',
    category: 'Home Care',
    image: '/images/hand-wash.png',
    imageAlt: 'Clotet multipurpose liquid soap bottles with gold pumps',
    rating: 4.8,
    reviewCount: 96,
    badge: 'Hot',
    featured: true,
    variants: [{ id: '1l', label: '1 Litre', price: 1500 }],
  },
  {
    id: 'air-freshener',
    name: 'Air Freshener',
    tagline: 'Fresh Air. Better Living.',
    description:
      'Refreshes any room with a clean, long-lasting floral finish.',
    category: 'Fragrance',
    image: '/images/air-freshener.png',
    imageAlt: 'Clotet Air Freshener spray bottles surrounded by pink roses',
    rating: 4.8,
    reviewCount: 82,
    badge: 'New',
    featured: true,
    isDeal: true,
    variants: [
      { id: '250ml', label: '250ml', price: 600 },
      { id: '500ml', label: '500ml', price: 1200, compareAtPrice: 1400 },
    ],
  },
  {
    id: 'detergent',
    name: 'Detergent',
    tagline: 'Deep Clean. Every Wash.',
    description:
      'Clotet detergent for laundry day — available in sachets and a family-size plastic pack.',
    category: 'Laundry',
    image: '/images/story-detergent-team.jpg',
    imageAlt: 'CMF brothers holding packs of Clotet detergent at the production facility',
    rating: 4.9,
    reviewCount: 142,
    badge: 'Hot',
    featured: true,
    isDeal: true,
    variants: [
      { id: '180g-sachet', label: '180g sachet', price: 350 },
      { id: '850g-sachet', label: '850g sachet', price: 2000 },
      { id: '850g-plastic', label: '850g plastic', price: 2500, compareAtPrice: 2900 },
    ],
  },
  {
    id: 'car-wash',
    name: 'Car Wash',
    tagline: 'Showroom Shine. Every Time.',
    description:
      'A rich car wash concentrate that lifts road grime and leaves a clean gloss.',
    category: 'Auto Care',
    image: '/images/story-retail-outlet.jpg',
    imageAlt: 'Clotet products displayed on the shelves of the CMF retail outlet',
    rating: 4.7,
    reviewCount: 64,
    badge: 'New',
    featured: true,
    isDeal: true,
    variants: [{ id: '500ml', label: '500ml', price: 1500 }],
  },
  {
    id: 'candela-claret-candles',
    name: 'Candela Claret Candles',
    tagline: 'Light of Faith. Hope that Never Fades.',
    description:
      'Devotional candles produced at our own candle factory for prayer, parish and home.',
    category: 'Candles',
    image: '/images/candles.png',
    imageAlt: 'Candela Claret white devotional candles in a labelled pack',
    rating: 5.0,
    reviewCount: 175,
    badge: 'Signature',
    featured: true,
    variants: [{ id: 'pack', label: 'Pack', price: null }],
  },
  {
    id: 'multipurpose-soap',
    name: 'Multipurpose Soap',
    tagline: 'Clean with Care. Made for Everyday.',
    description:
      'A dependable everyday bar for laundry, dishes and general household cleaning.',
    category: 'Laundry',
    image: '/images/clotet-soap-sachet.png',
    imageAlt: 'Clotet Multipurpose Soap 70g blue sachet with deep clean formula',
    rating: 4.8,
    reviewCount: 73,
    badge: 'New',
    featured: true,
    variants: [{ id: '70g-sachet', label: '70g sachet', price: null }],
  },
  {
    id: 'sachet-water',
    name: 'Sachet Water',
    tagline: 'Pure Refreshment. Trusted Daily.',
    description:
      'Clean, hygienically packaged drinking water for homes, parishes, and events.',
    category: 'Water',
    image: '/assets/aistudio/IMG-20261214-WA0939_9ef921d7.jpg',
    imageAlt: 'Clotet Sachet Water and complete home care range',
    rating: 4.9,
    reviewCount: 89,
    featured: false,
    variants: [{ id: 'per-bag', label: 'Per bag', price: 400 }],
  },
  {
    id: 'complete-home-bundle',
    name: 'Complete Home Care Bundle',
    tagline: 'Everything for a Cleaner Home — 20% Family Savings.',
    description:
      'Includes Toilet Cleaner 500ml, Dishwash 1L, Multipurpose Soap 1L, Air Freshener 500ml & Detergent 850g.',
    category: 'Home Care',
    image: '/assets/aistudio/IMG-20261214-WA0939_9ef921d7.jpg',
    imageAlt: 'The Complete Clotet Home Care Range family bundle',
    rating: 5.0,
    reviewCount: 54,
    badge: '-20% Bundle',
    isDeal: true,
    variants: [{ id: 'family-set', label: '5-Item Set', price: 6960, compareAtPrice: 8700 }],
  },
];

export const PRICE_LIST: PriceListItem[] = [
  { id: 'pl-1', productId: 'toilet-cleaner', variantId: '500ml', name: 'Toilet Cleaner', size: '500ml', price: 2000 },
  { id: 'pl-2', productId: 'car-wash', variantId: '500ml', name: 'Car Wash', size: '500ml', price: 1500 },
  { id: 'pl-3', productId: 'detergent', variantId: '180g-sachet', name: 'Detergent', size: '180g sachet', price: 350 },
  { id: 'pl-4', productId: 'detergent', variantId: '850g-sachet', name: 'Detergent', size: '850g sachet', price: 2000 },
  { id: 'pl-5', productId: 'detergent', variantId: '850g-plastic', name: 'Detergent', size: '850g plastic', price: 2500 },
  { id: 'pl-6', productId: 'multipurpose-liquid-soap', variantId: '1l', name: 'Multipurpose Liquid Soap', size: '1 Litre', price: 1500 },
  { id: 'pl-7', productId: 'dishwash-liquid-soap', variantId: '1l', name: 'Dishwash Liquid Soap', size: '1 Litre', price: 1500 },
  { id: 'pl-8', productId: 'air-freshener', variantId: '250ml', name: 'Air Freshener', size: '250ml', price: 600 },
  { id: 'pl-9', productId: 'air-freshener', variantId: '500ml', name: 'Air Freshener', size: '500ml', price: 1200 },
  { id: 'pl-10', productId: 'sachet-water', variantId: 'per-bag', name: 'Sachet Water', size: 'Per bag', price: 400 },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'm1',
    era: '20 October 2023',
    title: 'An idea becomes a mission',
    description:
      'The Clotet–Candela project was born within the CMF West Nigeria Delegation: a self-sustaining venture that would fund formation and ministry while serving ordinary homes.',
    image: '/images/story-foundation.jpg',
    alt: 'Foundation work begins on the Clotet-Candela production site',
  },
  {
    id: 'm2',
    era: 'The agreement',
    title: 'Machines for the candle factory',
    description:
      'A formal contract was signed for the candle production machines — the first concrete step from vision to a working factory floor.',
    image: '/images/story-contract-signing.jpg',
    alt: 'Signing the contract for the candle production machines',
  },
  {
    id: 'm3',
    era: 'The workshop',
    title: 'Wick by wick, by hand',
    description:
      'In the open-air workshop the team threads and dips wicks by hand before every batch of candles is moulded.',
    image: '/images/story-building.jpg',
    alt: 'The team preparing candle wicks by hand in the workshop',
  },
  {
    id: 'm4',
    era: 'Production begins',
    title: 'Candela Claret is lit',
    description:
      'Pioneered by Bro. Pam Weng James, CMF, the candle line began turning wax into light for parishes and homes across Nigeria.',
    image: '/images/story-candle-machine.jpg',
    alt: 'The Candela Claret candle production machine running',
  },
  {
    id: 'm5',
    era: 'Commissioning',
    title: 'Blessed and commissioned',
    description:
      'The Major Superior, VRF Augustine Mabsegun Medaiyedu-Ambrose, CMF, blessed the facility and commissioned the work.',
    image: '/images/story-blessing.jpg',
    alt: 'The Major Superior blessing the new factory',
  },
  {
    id: 'm6',
    era: 'Today',
    title: 'Claret Plaza and beyond',
    description:
      'Our pioneer staff serve customers at the outlet, while NAFDAC-conscious production keeps Clotet home care and Candela Claret candles moving nationwide.',
    image: '/images/story-staff-storefront.jpg',
    alt: 'Pioneer staff at the Claret Plaza retail outlet',
  },
  {
    id: 'm7',
    era: 'Tomorrow',
    title: 'Supply that serves',
    description:
      'Every carton that leaves our doors carries the same promise: quality you can trust, and a ministry you help carry forward.',
    image: '/images/story-candle-supply.jpg',
    alt: 'Cartons of candles being loaded for distribution',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'g1', image: '/images/story-staff-storefront.jpg', caption: 'Pioneer Clotet Ventures staff outside the Claret Plaza outlet' },
  { id: 'g2', image: '/images/story-blessing.jpg', caption: 'The Major Superior blessing the Clotet-Candela factory' },
  { id: 'g3', image: '/images/story-candle-machine.jpg', caption: 'Candela Claret candle production machine at work' },
  { id: 'g4', image: '/images/story-detergent-team.jpg', caption: 'CMF brothers presenting packs of Clotet detergent' },
  { id: 'g5', image: '/images/story-factory-pour.jpg', caption: 'Filling Clotet home care liquids at the production facility' },
  { id: 'g6', image: '/images/story-candle-packs.jpg', caption: 'Finished Candela Claret candle packs' },
  { id: 'g7', image: '/images/story-retail-outlet.jpg', caption: 'Clotet products on the shelves of the CMF retail outlet' },
  { id: 'g8', image: '/images/story-production-joy.jpg', caption: 'The production team celebrating a completed batch' },
  { id: 'g9', image: '/images/story-candle-closeup.jpg', caption: 'Close-up of freshly moulded Candela Claret candles' },
  { id: 'g10', image: '/images/story-factory-line.jpg', caption: 'The Clotet production line in operation' },
  { id: 'g11', image: '/images/story-candle-cartons.jpg', caption: 'Cartons of Candela Claret candles stacked for dispatch' },
  { id: 'g12', image: '/images/story-candle-supply.jpg', caption: 'Loading candle cartons for nationwide distribution' },
  { id: 'g13', image: '/images/story-building.jpg', caption: 'Preparing candle wicks by hand in the workshop' },
  { id: 'g14', image: '/images/story-contract-signing.jpg', caption: 'Signing the contract for the candle production machines' },
];

export const QUOTES: QuoteItem[] = [
  {
    id: 'charism',
    label: 'The Claretian charism',
    source: 'CMF West Nigeria Delegation',
    quote: '“Mission is not only what we do — mission is who we are.”',
  },
  {
    id: 'vision',
    label: 'The Clotet–Candela vision',
    source: 'Begun 20 October 2023',
    quote: '“A self-sustaining venture so that formation, ministry and outreach can continue without burdening the people we serve.”',
  },
  {
    id: 'candela',
    label: 'Candela Claret',
    source: 'Our candle line',
    quote: '“Every candle we mould is light for a home, a parish and a prayer that keeps burning.”',
  },
  {
    id: 'clotet',
    label: 'Clotet Home Care',
    source: 'Our promise to every household',
    quote: '“Quality you can trust, care you can feel — cleanliness is close to godliness.”',
  },
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    author: 'Mrs. Chinyere Okafor',
    role: 'Homeowner & Regular Buyer',
    location: 'Ojodu Berger, Lagos',
    rating: 5,
    product: 'Dishwash & Toilet Cleaner',
    comment:
      'The Toilet Cleaner and Dishwash Liquid rival imported brands twice the price. Knowing our purchase supports Claretian outreach makes every restock meaningful.',
  },
  {
    id: 'r2',
    author: 'Rev. Fr. Emmanuel Adeyemi',
    role: 'Parish Sacristy Coordinator',
    location: 'Ikeja, Lagos',
    rating: 5,
    product: 'Candela Claret Candles',
    comment:
      'Clean-burning, steady flame, zero messy dripping. Our parish orders Candela Claret cartons monthly and delivery has never failed once.',
  },
  {
    id: 'r3',
    author: 'Mr. Tunde Balogun',
    role: 'Wholesale Supermarket Owner',
    location: 'Abeokuta, Ogun State',
    rating: 5,
    product: 'Detergent 850g & Air Freshener',
    comment:
      'Fast dispatch from Claret Plaza and customers come back specifically asking for the Air Freshener and 850g Detergent packs.',
  },
];

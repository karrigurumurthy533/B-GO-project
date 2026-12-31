import type { ImageSourcePropType } from 'react-native';

export const BgoImages = {
  splash: require('@/assets/bgo/img1.png') as ImageSourcePropType,
  splashHero: require('@/assets/bgo/splash-hero.jpg') as ImageSourcePropType,
  onboarding: require('@/assets/bgo/img2.png') as ImageSourcePropType,
  logo: require('@/assets/bgo/logo.png') as ImageSourcePropType,
  trackScooty: require('@/assets/bgo/trackscooty.png') as ImageSourcePropType,
  customer: require('@/assets/bgo/CUSTMOR.png') as ImageSourcePropType,
  vendor: require('@/assets/bgo/VENDOR.png') as ImageSourcePropType,
  groceries: require('@/assets/bgo/groceries.png') as ImageSourcePropType,
  vegetables: require('@/assets/bgo/vegetables-new.jpg') as ImageSourcePropType,
  fruits: require('@/assets/bgo/fruits-new.jpg') as ImageSourcePropType,
  milkDairy: require('@/assets/bgo/milk_dairy.png') as ImageSourcePropType,
  bakerySnacks: require('@/assets/bgo/bakery_snacks.png') as ImageSourcePropType,
  medical: require('@/assets/bgo/medical.png') as ImageSourcePropType,
  foodOrders: require('@/assets/bgo/food_orders.png') as ImageSourcePropType,
  anyOther: require('@/assets/bgo/any_other_item.png') as ImageSourcePropType,
  offer: require('@/assets/bgo/offer.png') as ImageSourcePropType,
  cards: require('@/assets/bgo/cards.png') as ImageSourcePropType,
  heroBanner: require('@/assets/bgo/products/hero-banner.jpg') as ImageSourcePropType,
  homeFooterSeal: require('@/assets/bgo/home-footer-seal.jpg') as ImageSourcePropType,
  homeFooterSkyline: require('@/assets/bgo/home-footer-skyline.jpg') as ImageSourcePropType,
} as const;

export const ProductPhotos = {
  tomatoes: require('@/assets/bgo/products/tomatoes.jpg') as ImageSourcePropType,
  onions: require('@/assets/bgo/products/onions.jpg') as ImageSourcePropType,
  potatoes: require('@/assets/bgo/products/potatoes.jpg') as ImageSourcePropType,
  banana: require('@/assets/bgo/products/banana.jpg') as ImageSourcePropType,
  apple: require('@/assets/bgo/products/apple.jpg') as ImageSourcePropType,
  grapes: require('@/assets/bgo/products/grapes.jpg') as ImageSourcePropType,
  rice: require('@/assets/bgo/products/rice.jpg') as ImageSourcePropType,
  toorDal: require('@/assets/bgo/products/toor-dal.jpg') as ImageSourcePropType,
  sugar: require('@/assets/bgo/products/sugar.jpg') as ImageSourcePropType,
  milk: require('@/assets/bgo/products/milk.jpg') as ImageSourcePropType,
  curd: require('@/assets/bgo/products/curd.jpg') as ImageSourcePropType,
  paneer: require('@/assets/bgo/products/paneer.jpg') as ImageSourcePropType,
  bread: require('@/assets/bgo/products/bread.jpg') as ImageSourcePropType,
  biscuits: require('@/assets/bgo/products/biscuits.jpg') as ImageSourcePropType,
  cake: require('@/assets/bgo/products/cake.jpg') as ImageSourcePropType,
} as const;

export type ServiceRole = 'agent' | 'customer' | 'vendor';

export const SERVICE_OPTIONS: {
  id: ServiceRole;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
}[] = [
  {
    id: 'agent',
    title: 'Delivery Agent',
    subtitle: 'Deliver orders and earn with B-GO',
    image: BgoImages.trackScooty,
  },
  {
    id: 'customer',
    title: 'Customer',
    subtitle: 'Shop nearby and get it delivered',
    image: BgoImages.customer,
  },
  {
    id: 'vendor',
    title: 'Vendor',
    subtitle: 'List your shop and receive local orders',
    image: BgoImages.vendor,
  },
];

export type CategoryItem = {
  id: string;
  shortLabel: string;
  label: string;
  image: ImageSourcePropType;
  zoomed?: boolean;
};

export const CATEGORIES: CategoryItem[] = [
  { id: 'vegetables', shortLabel: 'Vegetables', label: 'Vegetables', image: BgoImages.vegetables, zoomed: false },
  { id: 'fruits', shortLabel: 'Fruits', label: 'Fruits', image: BgoImages.fruits, zoomed: false },
  { id: 'groceries', shortLabel: 'Groceries', label: 'Groceries', image: BgoImages.groceries, zoomed: true },
  { id: 'milk-dairy', shortLabel: 'Milk & Dairy', label: 'Milk & Dairy', image: BgoImages.milkDairy, zoomed: true },
  { id: 'bakery-snacks', shortLabel: 'Bakery & Snacks', label: 'Bakery & Snacks', image: BgoImages.bakerySnacks, zoomed: true },
  { id: 'medical', shortLabel: 'Medical', label: 'Medical', image: BgoImages.medical, zoomed: true },
  { id: 'food-orders', shortLabel: 'Food Orders', label: 'Food Orders', image: BgoImages.foodOrders, zoomed: true },
  { id: 'any-other', shortLabel: 'Any Other', label: 'Any Other Item', image: BgoImages.anyOther, zoomed: true },
];

export type ProductItem = {
  id: string;
  category: string;
  name: string;
  unit: string;
  description: string;
  price: number;
  mrp?: number;
  discountPct?: number;
  rating: number;
  reviews: number;
  eta: string;
  image: ImageSourcePropType;
  zoomed?: boolean;
};

export const ALL_PRODUCTS: ProductItem[] = [
  // Vegetables
  {
    id: 'tomatoes',
    category: 'Vegetables',
    name: 'Tomatoes',
    unit: '1 kg',
    description: 'Fresh red tomatoes, rich in taste',
    price: 30,
    mrp: 35,
    discountPct: 14,
    rating: 4.6,
    reviews: 312,
    eta: '10 mins',
    image: ProductPhotos.tomatoes,
  },
  {
    id: 'onions',
    category: 'Vegetables',
    name: 'Onions',
    unit: '1 kg',
    description: 'Farm fresh onions for everyday cooking',
    price: 28,
    mrp: 32,
    discountPct: 12,
    rating: 4.5,
    reviews: 198,
    eta: '10 mins',
    image: ProductPhotos.onions,
  },
  {
    id: 'potatoes',
    category: 'Vegetables',
    name: 'Potatoes',
    unit: '1 kg',
    description: 'High quality potatoes',
    price: 26,
    rating: 4.4,
    reviews: 156,
    eta: '10 mins',
    image: ProductPhotos.potatoes,
  },

  // Fruits
  {
    id: 'banana',
    category: 'Fruits',
    name: 'Banana',
    unit: '1 kg',
    description: 'Naturally ripened bananas',
    price: 42,
    mrp: 50,
    discountPct: 16,
    rating: 4.7,
    reviews: 426,
    eta: '10 mins',
    image: ProductPhotos.banana,
  },
  {
    id: 'apple',
    category: 'Fruits',
    name: 'Apple',
    unit: '1 kg',
    description: 'Crisp and juicy apples',
    price: 120,
    rating: 4.6,
    reviews: 280,
    eta: '10 mins',
    image: ProductPhotos.apple,
  },
  {
    id: 'grapes',
    category: 'Fruits',
    name: 'Grapes',
    unit: '500 g',
    description: 'Sweet and seedless grapes',
    price: 68,
    mrp: 80,
    discountPct: 15,
    rating: 4.8,
    reviews: 320,
    eta: '10 mins',
    image: ProductPhotos.grapes,
  },

  // Groceries
  {
    id: 'rice',
    category: 'Groceries',
    name: 'Sona Masoori Rice',
    unit: '5 kg',
    description: 'Premium quality Sona Masoori rice',
    price: 280,
    rating: 4.7,
    reviews: 514,
    eta: '12 mins',
    image: ProductPhotos.rice,
  },
  {
    id: 'dal',
    category: 'Groceries',
    name: 'Toor Dal',
    unit: '1 kg',
    description: 'Unpolished, high protein dal',
    price: 120,
    rating: 4.6,
    reviews: 289,
    eta: '12 mins',
    image: ProductPhotos.toorDal,
  },
  {
    id: 'sugar',
    category: 'Groceries',
    name: 'Sugar',
    unit: '1 kg',
    description: 'Pure and hygienic sugar',
    price: 48,
    rating: 4.5,
    reviews: 210,
    eta: '12 mins',
    image: ProductPhotos.sugar,
  },
  {
    id: 'oil',
    category: 'Groceries',
    name: 'Sunflower Oil',
    unit: '1 ltr',
    description: 'Light refined cooking oil',
    price: 160,
    mrp: 175,
    discountPct: 9,
    rating: 4.6,
    reviews: 175,
    eta: '12 mins',
    image: BgoImages.groceries,
    zoomed: true,
  },
  {
    id: 'wheat',
    category: 'Groceries',
    name: 'Wheat Flour',
    unit: '1 kg',
    description: 'Freshly milled whole wheat atta',
    price: 36,
    rating: 4.5,
    reviews: 142,
    eta: '12 mins',
    image: BgoImages.groceries,
    zoomed: true,
  },

  // Milk & Dairy
  {
    id: 'milk',
    category: 'Milk & Dairy',
    name: 'Milk',
    unit: '1 L',
    description: 'Fresh and pure cow milk',
    price: 54,
    mrp: 60,
    discountPct: 10,
    rating: 4.8,
    reviews: 640,
    eta: '8 mins',
    image: ProductPhotos.milk,
  },
  {
    id: 'curd',
    category: 'Milk & Dairy',
    name: 'Curd',
    unit: '500 g',
    description: 'Thick and fresh curd',
    price: 36,
    rating: 4.6,
    reviews: 234,
    eta: '8 mins',
    image: ProductPhotos.curd,
  },
  {
    id: 'paneer',
    category: 'Milk & Dairy',
    name: 'Paneer',
    unit: '200 g',
    description: 'Soft and fresh paneer',
    price: 85,
    rating: 4.7,
    reviews: 318,
    eta: '8 mins',
    image: ProductPhotos.paneer,
  },

  // Bakery & Snacks
  {
    id: 'bread',
    category: 'Bakery & Snacks',
    name: 'Bread',
    unit: '400 g',
    description: 'Soft and fresh white bread',
    price: 40,
    rating: 4.6,
    reviews: 392,
    eta: '10 mins',
    image: ProductPhotos.bread,
  },
  {
    id: 'biscuits',
    category: 'Bakery & Snacks',
    name: 'Biscuits',
    unit: '200 g',
    description: 'Crispy and tasty biscuits',
    price: 35,
    rating: 4.5,
    reviews: 265,
    eta: '10 mins',
    image: ProductPhotos.biscuits,
  },
  {
    id: 'cake',
    category: 'Bakery & Snacks',
    name: 'Cake',
    unit: '500 g',
    description: 'Fresh and delicious cake',
    price: 299,
    rating: 4.9,
    reviews: 184,
    eta: '15 mins',
    image: ProductPhotos.cake,
  },
];

export const DEMO_PRODUCTS: ProductItem[] = ALL_PRODUCTS;

export type HomeShelf = {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  iconImage: ImageSourcePropType;
  iconZoomed?: boolean;
  items: ProductItem[];
};

export const HOME_SHELVES: HomeShelf[] = [
  {
    id: 'vegetables',
    title: 'Vegetables',
    subtitle: 'Fresh & farm-fresh vegetables for your daily needs',
    categoryLabel: 'Vegetables',
    iconImage: BgoImages.vegetables,
    iconZoomed: false,
    items: ALL_PRODUCTS.filter((p) => p.category === 'Vegetables'),
  },
  {
    id: 'fruits',
    title: 'Fruits',
    subtitle: 'Seasonal and fresh fruits for a healthier you',
    categoryLabel: 'Fruits',
    iconImage: BgoImages.fruits,
    iconZoomed: false,
    items: ALL_PRODUCTS.filter((p) => p.category === 'Fruits'),
  },
  {
    id: 'groceries',
    title: 'Groceries',
    subtitle: 'Daily essentials at the best prices',
    categoryLabel: 'Groceries',
    iconImage: BgoImages.groceries,
    iconZoomed: true,
    items: ALL_PRODUCTS.filter((p) => p.category === 'Groceries').slice(0, 4),
  },
  {
    id: 'milk-dairy',
    title: 'Milk & Dairy',
    subtitle: 'Fresh dairy products delivered to your home',
    categoryLabel: 'Milk & Dairy',
    iconImage: BgoImages.milkDairy,
    iconZoomed: true,
    items: ALL_PRODUCTS.filter((p) => p.category === 'Milk & Dairy'),
  },
  {
    id: 'bakery-snacks',
    title: 'Bakery & Snacks',
    subtitle: 'Breads, cakes, biscuits and more',
    categoryLabel: 'Bakery & Snacks',
    iconImage: BgoImages.bakerySnacks,
    iconZoomed: true,
    items: ALL_PRODUCTS.filter((p) => p.category === 'Bakery & Snacks'),
  },
];

export const HERO_SLIDES = [
  {
    id: 'pickup',
    title: 'Pick up & deliver\nanything',
    subtitle: 'Tell us what you need.\nOur rider brings it to you.',
    cta: 'Order anything',
    badgeTop: 'Get',
    badgeMain: '20%',
    badgeMid: 'OFF',
    badgeBottom: 'on first order',
  },
  {
    id: 'fresh',
    title: 'Farm fresh\nin minutes',
    subtitle: 'Picked straight from trusted\nshops near you in Rajampeta.',
    cta: 'Shop fresh',
    badgeTop: 'Fast',
    badgeMain: '30',
    badgeMid: 'MIN',
    badgeBottom: 'express delivery',
  },
  {
    id: 'essentials',
    title: 'Daily essentials\nbest prices',
    subtitle: 'Zero hassle refills on rice,\ndal, oil, milk & bakery items.',
    cta: 'Browse deals',
    badgeTop: 'Use',
    badgeMain: '₹7',
    badgeMid: 'OFF',
    badgeBottom: 'code: WELCOME',
  },
] as const;

export const FREE_DELIVERY_THRESHOLD = 99;

export const CategoryGroupImages = {
  headerBasket: require('@/assets/bgo/cats/header-basket.jpg') as ImageSourcePropType,
  fruitsVeg: require('@/assets/bgo/cats/fruits-veg.jpg') as ImageSourcePropType,
  dairyBread: require('@/assets/bgo/cats/dairy-bread.jpg') as ImageSourcePropType,
  attaRice: require('@/assets/bgo/cats/atta-rice.jpg') as ImageSourcePropType,
  meatFish: require('@/assets/bgo/cats/meat-fish.jpg') as ImageSourcePropType,
  masalaDry: require('@/assets/bgo/cats/masala-dry.jpg') as ImageSourcePropType,
  breakfastSauces: require('@/assets/bgo/cats/breakfast-sauces.jpg') as ImageSourcePropType,
  packagedFood: require('@/assets/bgo/cats/packaged-food.jpg') as ImageSourcePropType,
  grainsPulses: require('@/assets/bgo/cats/grains-pulses.jpg') as ImageSourcePropType,
  teaCoffee: require('@/assets/bgo/cats/tea-coffee.jpg') as ImageSourcePropType,
  iceCreams: require('@/assets/bgo/cats/ice-creams.jpg') as ImageSourcePropType,
  frozenFood: require('@/assets/bgo/cats/frozen-food.jpg') as ImageSourcePropType,
  chipsNamkeens: require('@/assets/bgo/cats/chips-namkeens.jpg') as ImageSourcePropType,
  sweetCravings: require('@/assets/bgo/cats/sweet-cravings.jpg') as ImageSourcePropType,
  coldDrinks: require('@/assets/bgo/cats/cold-drinks.jpg') as ImageSourcePropType,
  munchiesDry: require('@/assets/bgo/cats/munchies-dry.jpg') as ImageSourcePropType,
  biscuitsCookies: require('@/assets/bgo/cats/biscuits-cookies.jpg') as ImageSourcePropType,
} as const;

export type CategoryTile = {
  id: string;
  label: string;
  targetCategory: string;
  image: ImageSourcePropType;
};

export type CategoryGroup = {
  id: 'grocery' | 'snacks';
  title: string;
  items: CategoryTile[];
};

export const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: 'grocery',
    title: 'Grocery & Kitchen',
    items: [
      { id: 'fruits-veg', label: 'Fruits &\nVegetables', targetCategory: 'Vegetables', image: CategoryGroupImages.fruitsVeg },
      { id: 'dairy-bread', label: 'Dairy, Bread\n& Eggs', targetCategory: 'Milk & Dairy', image: CategoryGroupImages.dairyBread },
      { id: 'atta-rice', label: 'Atta, Rice,\nOil & Dals', targetCategory: 'Groceries', image: CategoryGroupImages.attaRice },
      { id: 'meat-fish', label: 'Meat, Fish\n& Eggs', targetCategory: 'Groceries', image: CategoryGroupImages.meatFish },
      { id: 'masala-dry', label: 'Masala &\nDry Fruits', targetCategory: 'Groceries', image: CategoryGroupImages.masalaDry },
      { id: 'breakfast-sauces', label: 'Breakfast\n& Sauces', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.breakfastSauces },
      { id: 'packaged-food', label: 'Packaged\nFood', targetCategory: 'Groceries', image: CategoryGroupImages.packagedFood },
      { id: 'grains-pulses', label: 'Grains\n& Pulses', targetCategory: 'Groceries', image: CategoryGroupImages.grainsPulses },
    ],
  },
  {
    id: 'snacks',
    title: 'Snacks & Drinks',
    items: [
      { id: 'tea-coffee', label: 'Tea, Coffee\n& More', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.teaCoffee },
      { id: 'ice-creams', label: 'Ice Creams\n& More', targetCategory: 'Milk & Dairy', image: CategoryGroupImages.iceCreams },
      { id: 'frozen-food', label: 'Frozen\nFood', targetCategory: 'Vegetables', image: CategoryGroupImages.frozenFood },
      { id: 'chips-namkeens', label: 'Chips &\nNamkeens', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.chipsNamkeens },
      { id: 'sweet-cravings', label: 'Sweet\nCravings', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.sweetCravings },
      { id: 'cold-drinks', label: 'Cold Drinks\n& Juices', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.coldDrinks },
      { id: 'munchies-dry', label: 'Munchies &\nDry Snacks', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.munchiesDry },
      { id: 'biscuits-cookies', label: 'Biscuits\n& Cookies', targetCategory: 'Bakery & Snacks', image: CategoryGroupImages.biscuitsCookies },
    ],
  },
];

export const PRICING = {
  baseFee: 20,
  distanceFee: 12,
  distanceLabel: '2.4 km',
  couponCode: 'WELCOME',
  couponDiscount: 7,
  deliveryFee: 25,
} as const;

export type PastOrder = {
  id: string;
  date: string;
  category: string;
  summary: string;
  destination: string;
  itemIds: string[];
  total: number;
  status: 'Delivered';
  paymentLabel: string;
  store: string;
};

export const PAST_ORDERS: PastOrder[] = [
  {
    id: '#BG1037',
    date: 'Yesterday · 6:18 PM',
    category: 'Groceries',
    summary: 'Sona Masoori Rice, Toor Dal & Sugar',
    destination: 'Delivered to Home',
    itemIds: ['rice', 'dal', 'sugar'],
    total: 473,
    status: 'Delivered',
    paymentLabel: 'UPI',
    store: 'Sri Lakshmi Kirana',
  },
  {
    id: '#BG1029',
    date: '20 Nov · 12:42 PM',
    category: 'Milk & Dairy',
    summary: 'Milk, Curd & Paneer',
    destination: 'Delivered to Home',
    itemIds: ['milk', 'curd', 'paneer'],
    total: 200,
    status: 'Delivered',
    paymentLabel: 'COD',
    store: 'Fresh Dairy Hub',
  },
  {
    id: '#BG1018',
    date: '14 Nov · 5:09 PM',
    category: 'Vegetables & Fruits',
    summary: 'Tomatoes, Onions & Banana',
    destination: 'Delivered to Home',
    itemIds: ['tomatoes', 'onions', 'banana'],
    total: 125,
    status: 'Delivered',
    paymentLabel: 'UPI',
    store: 'Rajampeta Mandi',
  },
];

export const NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'pin' as const,
    title: 'Order delivered successfully',
    body: 'Your fresh vegetables order has been delivered. Enjoy your fresh picks!',
    time: 'Today · 10:30 AM',
    unread: true,
  },
  {
    id: 'n2',
    type: 'percent' as const,
    title: 'Special offer just for you',
    body: 'Get 20% OFF on your first order. Open B-GO and shop fresh today.',
    time: 'Today · 9:00 AM',
    unread: true,
  },
  {
    id: 'n3',
    type: 'check' as const,
    title: 'Order confirmed',
    body: 'Your order #BG1042 is confirmed and being prepared by the store.',
    time: 'Yesterday · 6:15 PM',
    unread: false,
  },
] as const;

export const HELP_TOPICS = [
  {
    id: 'track',
    icon: 'image' as const,
    title: 'Track an order',
    subtitle: 'See your rider’s live location',
    route: '/tracking' as const,
  },
  {
    id: 'cancel',
    icon: 'layers' as const,
    title: 'Orders & cancellations',
    subtitle: 'Change or cancel an order',
    toast: 'Order cancellation support is coming soon (demo)',
  },
  {
    id: 'payments',
    icon: 'card' as const,
    title: 'Payments & refunds',
    subtitle: 'Get help with a payment',
    toast: 'Payment support will be available here (demo)',
  },
] as const;

export const GENDER_OPTIONS = ['Female', 'Male', 'Non-binary', 'Prefer not to say'] as const;
export const VEHICLE_TYPES = ['Motorcycle', 'Scooter', 'Bicycle'] as const;

export function maskIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length < 4) {
    return '+91 ••••••••••';
  }
  return `+91 ${digits.slice(0, 2)}••••••${digits.slice(-2)}`;
}

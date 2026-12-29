import type { ImageSourcePropType } from 'react-native';

export const BgoImages = {
  splash: require('@/assets/bgo/img1.png') as ImageSourcePropType,
  onboarding: require('@/assets/bgo/img2.png') as ImageSourcePropType,
  logo: require('@/assets/bgo/logo.png') as ImageSourcePropType,
  trackScooty: require('@/assets/bgo/trackscooty.png') as ImageSourcePropType,
  customer: require('@/assets/bgo/CUSTMOR.png') as ImageSourcePropType,
  vendor: require('@/assets/bgo/VENDOR.png') as ImageSourcePropType,
  groceries: require('@/assets/bgo/groceries.png') as ImageSourcePropType,
  vegetables: require('@/assets/bgo/vegetables.png') as ImageSourcePropType,
  fruits: require('@/assets/bgo/fruits.png') as ImageSourcePropType,
  milkDairy: require('@/assets/bgo/milk_dairy.png') as ImageSourcePropType,
  bakerySnacks: require('@/assets/bgo/bakery_snacks.png') as ImageSourcePropType,
  medical: require('@/assets/bgo/medical.png') as ImageSourcePropType,
  foodOrders: require('@/assets/bgo/food_orders.png') as ImageSourcePropType,
  anyOther: require('@/assets/bgo/any_other_item.png') as ImageSourcePropType,
  offer: require('@/assets/bgo/offer.png') as ImageSourcePropType,
  cards: require('@/assets/bgo/cards.png') as ImageSourcePropType,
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
};

export const CATEGORIES: CategoryItem[] = [
  { id: 'groceries', shortLabel: 'Groceries', label: 'Groceries', image: BgoImages.groceries },
  { id: 'vegetables', shortLabel: 'Vegetables', label: 'Vegetables', image: BgoImages.vegetables },
  { id: 'fruits', shortLabel: 'Fruits', label: 'Fruits', image: BgoImages.fruits },
  { id: 'milk-dairy', shortLabel: 'Milk & Dairy', label: 'Milk & Dairy', image: BgoImages.milkDairy },
  { id: 'bakery-snacks', shortLabel: 'Bakery & Snacks', label: 'Bakery & Snacks', image: BgoImages.bakerySnacks },
  { id: 'medical', shortLabel: 'Medical', label: 'Medical', image: BgoImages.medical },
  { id: 'food-orders', shortLabel: 'Food Orders', label: 'Food Orders', image: BgoImages.foodOrders },
  { id: 'any-other', shortLabel: 'Any Other', label: 'Any Other Item', image: BgoImages.anyOther },
];

export type ProductItem = {
  id: string;
  name: string;
  unit: string;
  price: number;
  image: ImageSourcePropType;
};

export const DEMO_PRODUCTS: ProductItem[] = [
  { id: 'rice', name: 'Sona Masoori Rice', unit: '5 kg', price: 280, image: BgoImages.groceries },
  { id: 'dal', name: 'Toor Dal', unit: '1 kg', price: 120, image: BgoImages.groceries },
  { id: 'oil', name: 'Sunflower Oil', unit: '1 ltr', price: 160, image: BgoImages.groceries },
  { id: 'sugar', name: 'Sugar', unit: '1 kg', price: 48, image: BgoImages.groceries },
  { id: 'wheat', name: 'Wheat Flour', unit: '1 kg', price: 36, image: BgoImages.groceries },
];

export const PRICING = {
  baseFee: 20,
  distanceFee: 12,
  distanceLabel: '2.4 km',
  couponCode: 'WELCOME',
  couponDiscount: 7,
  deliveryFee: 25,
} as const;

export const PAST_ORDERS = [
  {
    id: '#BG1037',
    date: 'Yesterday · 6:18 PM',
    summary: 'Groceries · Rice, Toor Dal',
    destination: 'Delivered to Home',
    total: 400,
    status: 'Delivered',
  },
  {
    id: '#BG1029',
    date: '20 Nov · 12:42 PM',
    summary: 'Food Orders · Lunch',
    destination: 'Delivered to Home',
    total: 225,
    status: 'Delivered',
  },
] as const;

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

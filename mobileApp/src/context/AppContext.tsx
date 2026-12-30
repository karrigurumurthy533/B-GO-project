import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

import {
  DEMO_PRODUCTS,
  PRICING,
  maskIndianPhone,
  type ProductItem,
  type ServiceRole,
} from '@/data/bgo';

export type DeliveryMode = 'now' | 'schedule';
export type PaymentMethod = 'cod' | 'upi';

export type ProfileState = {
  name: string;
  phone: string;
  gender: string;
  address: string;
};

export type AgentDraft = {
  mobile: string;
  fullName: string;
  email: string;
  dob: string;
  vehicleType: string;
  vehicleNumber: string;
  documents: string[];
  accountHolder: string;
  accountNumber: string;
  ifsc: string;
};

export type OrderLineItem = {
  product: ProductItem;
  qty: number;
};

type AppContextValue = {
  selectedService: ServiceRole;
  setSelectedService: (role: ServiceRole) => void;
  phone: string;
  setPhone: (phone: string) => void;
  maskedPhone: string;
  profile: ProfileState;
  updateProfile: (patch: Partial<ProfileState>) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  cart: Record<string, number>;
  incItem: (productId: string) => void;
  decItem: (productId: string) => void;
  resetCart: () => void;
  cartLines: OrderLineItem[];
  itemCount: number;
  itemsSubtotal: number;
  deliveryTotal: number;
  payableTotal: number;
  deliveryMode: DeliveryMode;
  setDeliveryMode: (mode: DeliveryMode) => void;
  instructions: string;
  setInstructions: (text: string) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  activeOrder: {
    id: string;
    category: string;
    lines: OrderLineItem[];
    itemCount: number;
    itemsSubtotal: number;
    total: number;
    paymentMethod: PaymentMethod;
    placedAt: string;
  };
  confirmCurrentOrder: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  agentModalOpen: boolean;
  setAgentModalOpen: (open: boolean) => void;
  agentDraft: AgentDraft;
  updateAgentDraft: (patch: Partial<AgentDraft>) => void;
  resetAgentDraft: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
};

const DEFAULT_PROFILE: ProfileState = {
  name: 'B-GO Customer',
  phone: '9876543210',
  gender: '',
  address: 'Home · Main Road, Rajampeta',
};

const DEFAULT_AGENT_DRAFT: AgentDraft = {
  mobile: '',
  fullName: '',
  email: '',
  dob: '',
  vehicleType: '',
  vehicleNumber: '',
  documents: [],
  accountHolder: '',
  accountNumber: '',
  ifsc: '',
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedService, setSelectedService] = useState<ServiceRole>('customer');
  const [phone, setPhoneState] = useState('9876543210');
  const [profile, setProfile] = useState<ProfileState>(DEFAULT_PROFILE);
  const [activeCategory, setActiveCategory] = useState('Groceries');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('now');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [menuOpen, setMenuOpen] = useState(false);
  const [agentModalOpen, setAgentModalOpen] = useState(false);
  const [agentDraft, setAgentDraft] = useState<AgentDraft>(DEFAULT_AGENT_DRAFT);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string;
    category: string;
    lines: OrderLineItem[];
    itemCount: number;
    itemsSubtotal: number;
    total: number;
    paymentMethod: PaymentMethod;
    placedAt: string;
  }>({
    id: '#BG1042',
    category: 'Groceries',
    lines: [{ product: DEMO_PRODUCTS[0], qty: 1 }],
    itemCount: 1,
    itemsSubtotal: DEMO_PRODUCTS[0].price,
    total: DEMO_PRODUCTS[0].price + PRICING.deliveryFee,
    paymentMethod: 'cod',
    placedAt: 'Today · 9:41 AM',
  });

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const setPhone = useCallback((raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, 10);
    setPhoneState(clean);
    setProfile((prev) => ({ ...prev, phone: clean || prev.phone }));
  }, []);

  const updateProfile = useCallback((patch: Partial<ProfileState>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    if (patch.phone !== undefined) {
      const clean = patch.phone.replace(/\D/g, '').slice(0, 10);
      if (clean.length === 10) {
        setPhoneState(clean);
      }
    }
  }, []);

  const incItem = useCallback((productId: string) => {
    setCart((prev) => ({ ...prev, [productId]: (prev[productId] ?? 0) + 1 }));
  }, []);

  const decItem = useCallback((productId: string) => {
    setCart((prev) => {
      const nextQty = (prev[productId] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  }, []);

  const resetCart = useCallback(() => setCart({}), []);

  const cartLines = useMemo<OrderLineItem[]>(() => {
    return DEMO_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((product) => ({
      product,
      qty: cart[product.id],
    }));
  }, [cart]);

  const itemCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.qty, 0),
    [cartLines],
  );

  const itemsSubtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.product.price * line.qty, 0),
    [cartLines],
  );

  const deliveryTotal = PRICING.deliveryFee;
  const payableTotal = itemsSubtotal + deliveryTotal;

  const confirmCurrentOrder = useCallback(() => {
    const lines = cartLines.length > 0 ? cartLines : [{ product: DEMO_PRODUCTS[0], qty: 1 }];
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const sub = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    setConfirmedOrder({
      id: '#BG1042',
      category: activeCategory,
      lines,
      itemCount: count,
      itemsSubtotal: sub,
      total: sub + PRICING.deliveryFee,
      paymentMethod,
      placedAt: 'Today · 9:41 AM',
    });
  }, [activeCategory, cartLines, paymentMethod]);

  const updateAgentDraft = useCallback((patch: Partial<AgentDraft>) => {
    setAgentDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetAgentDraft = useCallback(() => setAgentDraft(DEFAULT_AGENT_DRAFT), []);

  const maskedPhone = useMemo(() => maskIndianPhone(profile.phone || phone), [profile.phone, phone]);

  const value = useMemo<AppContextValue>(
    () => ({
      selectedService,
      setSelectedService,
      phone,
      setPhone,
      maskedPhone,
      profile,
      updateProfile,
      activeCategory,
      setActiveCategory,
      cart,
      incItem,
      decItem,
      resetCart,
      cartLines,
      itemCount,
      itemsSubtotal,
      deliveryTotal,
      payableTotal,
      deliveryMode,
      setDeliveryMode,
      instructions,
      setInstructions,
      paymentMethod,
      setPaymentMethod,
      activeOrder: confirmedOrder,
      confirmCurrentOrder,
      menuOpen,
      setMenuOpen,
      agentModalOpen,
      setAgentModalOpen,
      agentDraft,
      updateAgentDraft,
      resetAgentDraft,
      toastMessage,
      showToast,
    }),
    [
      selectedService,
      phone,
      setPhone,
      maskedPhone,
      profile,
      updateProfile,
      activeCategory,
      cart,
      incItem,
      decItem,
      resetCart,
      cartLines,
      itemCount,
      itemsSubtotal,
      deliveryTotal,
      payableTotal,
      deliveryMode,
      instructions,
      paymentMethod,
      confirmedOrder,
      confirmCurrentOrder,
      menuOpen,
      agentModalOpen,
      agentDraft,
      updateAgentDraft,
      resetAgentDraft,
      toastMessage,
      showToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}

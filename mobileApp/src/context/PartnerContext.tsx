import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type PartnerVehicleType = 'Bike' | 'Scooter' | 'E-Bike';
export type PartnerGender = 'Male' | 'Female' | 'Other';
export type EarningsPeriod = 'Today' | 'Week' | 'Month';

export type PartnerKycDraft = {
  mobile: string;
  fullName: string;
  dob: string;
  gender: PartnerGender;
  altPhone: string;
  aadhaarUploaded: boolean;
  panUploaded: boolean;
  dlUploaded: boolean;
  vehicleType: PartnerVehicleType;
  vehicleNumber: string;
  vehicleModel: string;
  rcUploaded: boolean;
  accountHolder: string;
  accountNumber: string;
  ifsc: string;
  bankName: string;
};

export type PartnerPaymentType = 'COD' | 'UPI' | 'CARD';

export type PartnerOrder = {
  id: string;
  storeName: string;
  storeAddress: string;
  pickupDistance: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  dropDistance: string;
  etaMins: number;
  itemCount: number;
  bagCount: number;
  paymentType: PartnerPaymentType;
  collectAmount: number;
  earning: number;
  customerOtp: string;
  pickupOtp: string;
  status: 'incoming' | 'accepted' | 'picked_up' | 'delivered';
};

export type PartnerOrderHistoryItem = {
  id: string;
  date: string;
  store: string;
  customer: string;
  distance: string;
  earning: number;
  paymentType: PartnerPaymentType;
  codAmount: number;
  orderValue: number;
  status: 'Delivered';
};

type PartnerContextValue = {
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  toggleOnline: () => void;
  kyc: PartnerKycDraft;
  updateKyc: (patch: Partial<PartnerKycDraft>) => void;
  isRegistered: boolean;
  setIsRegistered: (val: boolean) => void;
  activeOrder: PartnerOrder;
  acceptOrder: () => void;
  declineOrder: () => void;
  confirmPickup: () => void;
  completeDelivery: () => void;
  resetIncomingOrder: () => void;
  hasIncomingOrder: boolean;
  todayEarnings: number;
  todayOrders: number;
  todayDistance: number;
  rating: number;
  codCollected: number;
  settleCod: () => void;
  history: PartnerOrderHistoryItem[];
  earningsByPeriod: Record<
    EarningsPeriod,
    { earnings: number; orders: number; distance: number; cod: number }
  >;
};

const INITIAL_KYC: PartnerKycDraft = {
  mobile: '9876543210',
  fullName: 'CH. Gopi Ramanarao',
  dob: '16 Jun 1999',
  gender: 'Male',
  altPhone: '9876543210',
  aadhaarUploaded: true,
  panUploaded: true,
  dlUploaded: true,
  vehicleType: 'Bike',
  vehicleNumber: 'AP04HG4567',
  vehicleModel: 'Yamaha FZS',
  rcUploaded: true,
  accountHolder: 'CH. Gopi Ramanarao',
  accountNumber: '382910449421',
  ifsc: 'SBIN0001234',
  bankName: 'State Bank of India',
};

const DEFAULT_ORDER: PartnerOrder = {
  id: '#BG012458',
  storeName: 'Srinivas Groceries',
  storeAddress: 'Main Road, Rajampeta',
  pickupDistance: '1.2 km',
  customerName: 'Venkat Kumar',
  customerAddress: 'Bazaar Street, Rajampeta',
  customerPhone: '+91 98480 12345',
  dropDistance: '3.4 km',
  etaMins: 8,
  itemCount: 12,
  bagCount: 2,
  paymentType: 'UPI',
  collectAmount: 0,
  earning: 47,
  customerOtp: '4821',
  pickupOtp: '6390',
  status: 'incoming',
};

const INITIAL_HISTORY: PartnerOrderHistoryItem[] = [
  {
    id: '#BG012455',
    date: 'Today · 1:42 PM',
    store: 'Sri Lakshmi Kirana',
    customer: 'Suresh Reddy',
    distance: '2.8 km',
    earning: 42,
    paymentType: 'UPI',
    codAmount: 0,
    orderValue: 380,
    status: 'Delivered',
  },
  {
    id: '#BG012449',
    date: 'Today · 11:20 AM',
    store: 'Fresh Dairy Hub',
    customer: 'Lakshmi Devi',
    distance: '1.9 km',
    earning: 35,
    paymentType: 'COD',
    codAmount: 245,
    orderValue: 245,
    status: 'Delivered',
  },
  {
    id: '#BG012442',
    date: 'Today · 9:45 AM',
    store: 'Rajampeta Medical',
    customer: 'Anitha Rao',
    distance: '2.2 km',
    earning: 38,
    paymentType: 'CARD',
    codAmount: 0,
    orderValue: 410,
    status: 'Delivered',
  },
  {
    id: '#BG012438',
    date: 'Yesterday · 7:15 PM',
    store: 'Rajampeta Mandi',
    customer: 'Ramesh Babu',
    distance: '4.1 km',
    earning: 58,
    paymentType: 'UPI',
    codAmount: 0,
    orderValue: 620,
    status: 'Delivered',
  },
];

const PartnerContext = createContext<PartnerContextValue | null>(null);

export function PartnerProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [kyc, setKyc] = useState<PartnerKycDraft>(INITIAL_KYC);
  const [activeOrder, setActiveOrder] = useState<PartnerOrder>(DEFAULT_ORDER);
  const [hasIncomingOrder, setHasIncomingOrder] = useState(true);

  const [todayEarnings, setTodayEarnings] = useState(840);
  const [todayOrders, setTodayOrders] = useState(18);
  const [todayDistance, setTodayDistance] = useState(36.5);
  const [codCollected, setCodCollected] = useState(245);
  const [history, setHistory] = useState<PartnerOrderHistoryItem[]>(INITIAL_HISTORY);
  const rating = 4.6;

  const toggleOnline = useCallback(() => {
    setIsOnline((prev) => !prev);
  }, []);

  const updateKyc = useCallback((patch: Partial<PartnerKycDraft>) => {
    setKyc((prev) => {
      const next = { ...prev, ...patch };
      if (patch.ifsc !== undefined) {
        const code = patch.ifsc.toUpperCase();
        if (code.startsWith('SBIN')) next.bankName = 'State Bank of India';
        else if (code.startsWith('HDFC')) next.bankName = 'HDFC Bank';
        else if (code.startsWith('ICIC')) next.bankName = 'ICICI Bank';
        else if (code.startsWith('UTIB')) next.bankName = 'Axis Bank';
        else if (code.length >= 4) next.bankName = 'Verified Indian Bank';
      }
      return next;
    });
  }, []);

  const acceptOrder = useCallback(() => {
    setActiveOrder((prev) => ({ ...prev, status: 'accepted' }));
  }, []);

  const declineOrder = useCallback(() => {
    setHasIncomingOrder(false);
  }, []);

  const confirmPickup = useCallback(() => {
    setActiveOrder((prev) => ({ ...prev, status: 'picked_up' }));
  }, []);

  const completeDelivery = useCallback(() => {
    setActiveOrder((prev) => {
      if (prev.status === 'delivered') return prev;
      setTodayEarnings((e) => e + prev.earning);
      setTodayOrders((o) => o + 1);
      setTodayDistance((d) => Number((d + 3.4).toFixed(1)));
      if (prev.paymentType === 'COD') {
        setCodCollected((c) => c + prev.collectAmount);
      }
      setHistory((h) => [
        {
          id: prev.id,
          date: 'Just now',
          store: prev.storeName,
          customer: prev.customerName,
          distance: prev.dropDistance,
          earning: prev.earning,
          paymentType: prev.paymentType,
          codAmount: prev.paymentType === 'COD' ? prev.collectAmount : 0,
          orderValue: prev.paymentType === 'COD' ? prev.collectAmount : 540,
          status: 'Delivered',
        },
        ...h,
      ]);
      return { ...prev, status: 'delivered' };
    });
  }, []);

  const resetIncomingOrder = useCallback(() => {
    setActiveOrder((prev) => {
      const nextIsCod = prev.paymentType !== 'COD';
      return {
        ...DEFAULT_ORDER,
        id: nextIsCod ? '#BG012459' : '#BG012460',
        paymentType: nextIsCod ? 'COD' : 'UPI',
        collectAmount: nextIsCod ? 420 : 0,
      };
    });
    setHasIncomingOrder(true);
  }, []);

  const settleCod = useCallback(() => {
    setCodCollected(0);
  }, []);

  const earningsByPeriod = useMemo(
    () => ({
      Today: {
        earnings: todayEarnings,
        orders: todayOrders,
        distance: todayDistance,
        cod: codCollected,
      },
      Week: {
        earnings: todayEarnings + 4320,
        orders: todayOrders + 94,
        distance: Number((todayDistance + 182.4).toFixed(1)),
        cod: codCollected,
      },
      Month: {
        earnings: todayEarnings + 18640,
        orders: todayOrders + 392,
        distance: Number((todayDistance + 748.2).toFixed(1)),
        cod: codCollected,
      },
    }),
    [todayEarnings, todayOrders, todayDistance, codCollected],
  );

  const value = useMemo<PartnerContextValue>(
    () => ({
      isOnline,
      setIsOnline,
      toggleOnline,
      kyc,
      updateKyc,
      isRegistered,
      setIsRegistered,
      activeOrder,
      acceptOrder,
      declineOrder,
      confirmPickup,
      completeDelivery,
      resetIncomingOrder,
      hasIncomingOrder,
      todayEarnings,
      todayOrders,
      todayDistance,
      rating,
      codCollected,
      settleCod,
      history,
      earningsByPeriod,
    }),
    [
      isOnline,
      toggleOnline,
      kyc,
      updateKyc,
      isRegistered,
      activeOrder,
      acceptOrder,
      declineOrder,
      confirmPickup,
      completeDelivery,
      resetIncomingOrder,
      hasIncomingOrder,
      todayEarnings,
      todayOrders,
      todayDistance,
      codCollected,
      settleCod,
      history,
      earningsByPeriod,
    ],
  );

  return <PartnerContext.Provider value={value}>{children}</PartnerContext.Provider>;
}

export function usePartner() {
  const ctx = useContext(PartnerContext);
  if (!ctx) throw new Error('usePartner must be used inside PartnerProvider');
  return ctx;
}

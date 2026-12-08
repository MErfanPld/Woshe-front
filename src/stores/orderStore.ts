import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type OrderStatus = 'registered' | 'reviewing' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: { slug: string; qty: number; option?: string }[];
  customerName?: string;
  customerMobile?: string;
  customerEmail?: string;
  recipient?: string;
  recipientMobile?: string;
  province?: string;
  city?: string;
  address?: string;
  plate?: string;
  unit?: string;
  postal?: string;
  notes?: string;
  date?: string;
  timeSlot?: string;
  total: number;
};

type State = {
  orders: Order[];
  create: (o: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  updateStatus: (id: string, status: OrderStatus) => void;
};

export const useOrderStore = create<State>()(
  persist(
    (set, get) => ({
      orders: [],
      create: (o) => {
        const order: Order = { id: `WSH-${Date.now().toString().slice(-6)}`, createdAt: new Date().toISOString(), status: 'registered', ...o };
        set({ orders: [order, ...get().orders] });
        return order;
      },
      updateStatus: (id, status) => set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)) }),
    }),
    { name: 'woshe.orders.v1' }
  )
);

export const ORDER_STATUSES: { key: OrderStatus; label: string }[] = [
  { key: 'registered', label: 'ثبت شده' },
  { key: 'reviewing', label: 'در حال بررسی' },
  { key: 'preparing', label: 'آماده‌سازی' },
  { key: 'shipped', label: 'ارسال شده' },
  { key: 'delivered', label: 'تحویل داده شده' },
  { key: 'cancelled', label: 'لغو شده' },
];

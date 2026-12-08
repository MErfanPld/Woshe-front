import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItem = { slug: string; qty: number; option?: string };

type State = {
  items: CartItem[];
  add: (slug: string, qty?: number, option?: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

export const useCartStore = create<State>()(
  persist(
    (set, get) => ({
      items: [],
      add: (slug, qty = 1, option) => {
        const items = [...get().items];
        const idx = items.findIndex((i) => i.slug === slug && i.option === option);
        if (idx > -1) items[idx].qty += qty;
        else items.push({ slug, qty, option });
        set({ items });
      },
      remove: (slug) => set({ items: get().items.filter((i) => i.slug !== slug) }),
      setQty: (slug, qty) => set({ items: get().items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, qty) } : i)) }),
      clear: () => set({ items: [] }),
    }),
    { name: 'woshe.cart.v1' }
  )
);

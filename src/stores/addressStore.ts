import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Address = {
  id: string;
  title: string;
  recipient: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  plate: string;
  unit: string;
  postal: string;
  isDefault?: boolean;
};

type State = {
  addresses: Address[];
  save: (a: Address) => void;
  remove: (id: string) => void;
  setDefault: (id: string) => void;
};

export const useAddressStore = create<State>()(
  persist(
    (set, get) => ({
      addresses: [],
      save: (a) => {
        const list = [...get().addresses];
        if (a.id) {
          const idx = list.findIndex((x) => x.id === a.id);
          if (idx > -1) list[idx] = { ...list[idx], ...a };
        } else {
          const id = `addr-${Date.now()}`;
          list.push({ ...a, id, isDefault: list.length === 0 });
        }
        set({ addresses: list });
      },
      remove: (id) => {
        let list = get().addresses.filter((a) => a.id !== id);
        if (list.length && !list.some((a) => a.isDefault)) list[0].isDefault = true;
        set({ addresses: list });
      },
      setDefault: (id) => set({ addresses: get().addresses.map((a) => ({ ...a, isDefault: a.id === id })) }),
    }),
    { name: 'woshe.addresses.v1' }
  )
);

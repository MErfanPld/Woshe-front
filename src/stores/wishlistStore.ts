import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type State = { slugs: string[]; toggle: (slug: string) => boolean; remove: (slug: string) => void; has: (slug: string) => boolean };

export const useWishlistStore = create<State>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const list = [...get().slugs];
        const idx = list.indexOf(slug);
        if (idx > -1) list.splice(idx, 1);
        else list.push(slug);
        set({ slugs: list });
        return list.includes(slug);
      },
      remove: (slug) => set({ slugs: get().slugs.filter((s) => s !== slug) }),
      has: (slug) => get().slugs.includes(slug),
    }),
    { name: 'woshe.wishlist.v1' }
  )
);

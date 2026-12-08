import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = { name: string; mobile: string; email?: string; demo?: boolean; at?: number };
export type Profile = { firstName: string; lastName: string; mobile: string; email: string; birthDate: string };

type State = {
  user: User | null;
  profile: Profile;
  login: (mobile: string, name?: string) => void;
  register: (payload: { name: string; mobile: string; email?: string }) => void;
  logout: () => void;
  updateProfile: (data: Partial<Profile>) => void;
};

const defaultProfile: Profile = { firstName: '', lastName: '', mobile: '', email: '', birthDate: '' };

export const useAuthStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      profile: defaultProfile,
      login: (mobile, name = 'کاربر وشه') => {
        const existing = get().user;
        const user = existing || { name, mobile, demo: true, at: Date.now() };
        set({ user });
        if (!get().profile.mobile) set({ profile: { ...defaultProfile, mobile, firstName: (user.name || '').split(' ')[0] } });
      },
      register: (payload) => {
        const user: User = { name: payload.name, mobile: payload.mobile, email: payload.email, demo: true, at: Date.now() };
        set({
          user,
          profile: {
            firstName: payload.name.split(' ')[0] || '',
            lastName: payload.name.split(' ').slice(1).join(' ') || '',
            mobile: payload.mobile,
            email: payload.email || '',
            birthDate: '',
          },
        });
      },
      logout: () => set({ user: null }),
      updateProfile: (data) => {
        const current = get().profile;
        const next = { ...current, ...data };
        const user = get().user;
        set({ profile: next });
        if (user) set({ user: { ...user, name: `${next.firstName} ${next.lastName}`.trim() || user.name } });
      },
    }),
    { name: 'woshe.user.v1' }
  )
);

'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

/**
 * Waits for the persisted store before deciding that the visitor is a guest.
 * Without this the first client render reads the SSR snapshot (user = null)
 * and pushes a signed-in user back to /login.
 */
export function useRequireAuth() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const store = useAuthStore.persist;
    const sync = () => setHydrated(store.hasHydrated());
    sync();
    const unsubscribe = store.onFinishHydration(sync);
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (hydrated && !user) router.push('/login');
  }, [hydrated, user, router]);

  return { user, ready: hydrated && Boolean(user) };
}

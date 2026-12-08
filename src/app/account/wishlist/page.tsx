'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useCartStore } from '@/stores/cartStore';
import { PRODUCTS } from '@/data/data';

export default function WishlistPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { slugs, remove } = useWishlistStore();
  const add = useCartStore((s) => s.add);
  const items = slugs.map((s) => PRODUCTS.find((p: any) => p.slug === s)).filter(Boolean);
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  if (!user) return null;
  return (
    <AccountLayout>
      <h1>علاقه‌مندی‌ها</h1>
      {items.length === 0 ? <p className="acc-empty">علاقه‌مندی‌ای ثبت نشده است.</p> : (
        <div className="p-grid">
          {items.map((p: any) => (
            <div key={p.slug} className="p-card">
              <Link href={`/product/${p.slug}`}><div className="p-media"><img src={p.image} alt={p.name} /></div><span className="p-name">{p.name}</span></Link>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button onClick={() => { add(p.slug, 1); alert('اضافه شد'); }}>افزودن به سبد</button>
                <button onClick={() => remove(p.slug)}>حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AccountLayout>
  );
}

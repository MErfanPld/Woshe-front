'use client';
import { useState } from 'react';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useCartStore } from '@/stores/cartStore';
import { PRODUCTS } from '@/data/data';

export default function WishlistPage() {
  const { ready } = useRequireAuth();
  const { slugs, remove } = useWishlistStore();
  const add = useCartStore((s) => s.add);
  const [note, setNote] = useState('');
  const items = slugs.map((s) => PRODUCTS.find((p: any) => p.slug === s)).filter(Boolean) as any[];
  if (!ready) return null;

  return (
    <AccountLayout>
      <h1>علاقه‌مندی‌ها</h1>
      <div className={`form-msg${note ? ' is-success' : ''}`} aria-live="polite">{note}</div>
      {items.length === 0 ? (
        <p className="acc-empty">علاقه‌مندی‌ای ثبت نشده است. <Link className="acc-link" href="/bouquets">مشاهده محصولات</Link></p>
      ) : (
        <div className="p-grid">
          {items.map((p) => (
            <div key={p.slug} className="p-card">
              <Link href={`/product/${p.slug}`}>
                <div className="p-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} loading="lazy" />
                </div>
                <span className="p-name">{p.name}</span>
              </Link>
              <div className="acc-wish-actions">
                <button type="button" onClick={() => { add(p.slug, 1); setNote(`«${p.name}» به سبد خرید اضافه شد.`); }}>افزودن به سبد</button>
                <button type="button" onClick={() => { remove(p.slug); setNote(''); }}>حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AccountLayout>
  );
}

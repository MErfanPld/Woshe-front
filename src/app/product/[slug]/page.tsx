'use client';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/data/data';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';

import { useParams } from 'next/navigation';

export default function ProductPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const product = PRODUCTS.find((p: any) => p.slug === slug);
  if (!product) return notFound();
  const add = useCartStore((s) => s.add);
  const wish = useWishlistStore();
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div><img src={product.image} alt={product.name} style={{ width: '100%' }} /></div>
        <div>
          <h1>{product.name}</h1>
          <p>{product.desc || ''}</p>
          <p>{new Intl.NumberFormat('fa-IR').format(product.price)} تومان</p>
          <button onClick={() => { add(product.slug, 1); alert('اضافه شد'); }}>افزودن به سبد خرید</button>
          <button onClick={() => wish.toggle(product.slug)} style={{ marginLeft: 8 }}>{wish.has(product.slug) ? '❤' : '♡'} علاقه‌مندی</button>
        </div>
      </div>
    </div>
  );
}

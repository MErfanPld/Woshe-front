'use client';
import Link from 'next/link';
import { PRODUCTS } from '@/data/data';
import { useCartStore } from '@/stores/cartStore';

export default function CartPage() {
  const { items, remove, setQty, clear } = useCartStore();
  const total = items.reduce((sum, i) => {
    const p = PRODUCTS.find((x: any) => x.slug === i.slug);
    return sum + (p?.price || 0) * i.qty;
  }, 0);
  if (items.length === 0) {
    return (
      <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', textAlign: 'center' }}>
        <h1>سبد خرید</h1>
        <p>سبد خرید شما خالی است.</p>
        <Link href="/bouquets" className="c-link">مشاهده محصولات</Link>
      </div>
    );
  }
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem' }}>
      <h1>سبد خرید</h1>
      <div className="cart-page">
        <div>
          {items.map((i) => {
            const p = PRODUCTS.find((x: any) => x.slug === i.slug);
            return (
              <div key={i.slug + (i.option || '')} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--line)', paddingBottom: '1rem' }}>
                <img src={p?.image} alt={p?.name} style={{ width: 80, height: 80, objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div>{p?.name}</div>
                  <div>{new Intl.NumberFormat('fa-IR').format(p?.price || 0)} تومان</div>
                  <div>
                    <button onClick={() => setQty(i.slug, i.qty - 1)}>−</button>
                    <span style={{ margin: '0 8px' }}>{i.qty}</span>
                    <button onClick={() => setQty(i.slug, i.qty + 1)}>+</button>
                    <button onClick={() => remove(i.slug)} style={{ marginLeft: 12 }}>حذف</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="cart-page-foot">
          <div>مجموع: {new Intl.NumberFormat('fa-IR').format(total)} تومان</div>
          <Link href="/checkout" className="c-link">ادامه و تکمیل سفارش</Link>
          <button onClick={clear}>خالی کردن سبد</button>
        </div>
      </div>
    </div>
  );
}

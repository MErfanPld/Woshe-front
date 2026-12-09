'use client';
import Link from 'next/link';
import { PRODUCTS } from '@/data/data';
import { useCartStore } from '@/stores/cartStore';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v);
}

export default function CartPage() {
  const { items, remove, setQty, clear } = useCartStore();
  const rows = items.map((i) => ({ ...i, product: PRODUCTS.find((p: any) => p.slug === i.slug) }));
  const total = rows.reduce((sum, r) => sum + (r.product?.price || 0) * r.qty, 0);

  return (
    <section className="wrap cart-wrap">
      <div className="cart-head">
        <span className="eyebrow">Your Selection</span>
        <h1>سبد خرید</h1>
      </div>

      {rows.length === 0 ? (
        <div className="cart-empty">
          <p>سبد خرید شما خالی است.</p>
          <Link className="c-link" href="/bouquets">مشاهده محصولات</Link>
        </div>
      ) : (
        <div className="cart-page">
          <div className="cart-page-list">
            {rows.map((r) => (
              <div className="cart-item" key={r.slug + (r.option || '')}>
                <Link href={`/product/${r.slug}`} className="cart-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.product?.image} alt={r.product?.name || r.slug} loading="lazy" decoding="async" />
                </Link>
                <div>
                  <Link className="ci-name" href={`/product/${r.slug}`}>{r.product?.name || r.slug}</Link>
                  {r.option && <span className="ci-price">{r.option}</span>}
                  <span className="ci-price">{money(r.product?.price || 0)} تومان</span>
                  <div className="qty">
                    <button type="button" onClick={() => setQty(r.slug, r.qty - 1)} aria-label="کاهش تعداد">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                    </button>
                    <span>{r.qty}</span>
                    <button type="button" onClick={() => setQty(r.slug, r.qty + 1)} aria-label="افزایش تعداد">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                    </button>
                  </div>
                </div>
                <button type="button" className="ci-remove" onClick={() => remove(r.slug)}>حذف</button>
              </div>
            ))}
          </div>

          <div className="cart-page-foot">
            <div className="cart-total"><span>مجموع</span><b>{money(total)} تومان</b></div>
            <Link className="form-btn" href="/checkout">ادامه و تکمیل سفارش</Link>
            <button type="button" className="form-btn btn-ghost" onClick={clear}>خالی کردن سبد</button>
            <Link className="cart-continue" href="/bouquets">افزودن محصول دیگر</Link>
          </div>
        </div>
      )}
    </section>
  );
}

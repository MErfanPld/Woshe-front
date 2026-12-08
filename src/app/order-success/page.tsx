'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function Content() {
  const sp = useSearchParams();
  const id = sp.get('id');
  return (
    <section className="wrap cart-wrap">
      <div className="cart-head">
        <span className="eyebrow">Thank You</span>
        <h1>سفارش ثبت شد</h1>
      </div>
      <div className="cart-empty">
        <p>شماره سفارش شما: <b dir="ltr">{id || '—'}</b></p>
        <p>کارشناسان وشه برای هماهنگی نهایی با شما تماس می‌گیرند. این سفارش نمایشی است و پرداختی انجام نشده است.</p>
        <div className="order-actions">
          <Link className="c-link" href="/account/orders">مشاهده سفارش‌ها</Link>
          <Link className="c-link" href="/">بازگشت به فروشگاه</Link>
        </div>
      </div>
    </section>
  );
}

export default function OrderSuccess() {
  return (
    <Suspense fallback={<div className="wrap cart-wrap" />}>
      <Content />
    </Suspense>
  );
}

'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function Content() {
  const sp = useSearchParams();
  const id = sp.get('id');
  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', textAlign: 'center' }}>
      <h1>سفارش ثبت شد</h1>
      <p>شماره سفارش: {id}</p>
      <Link href="/account/orders" className="c-link">مشاهده سفارش‌ها</Link>
      <br />
      <Link href="/" className="c-link">بازگشت به فروشگاه</Link>
    </div>
  );
}

export default function OrderSuccess() {
  return (
    <Suspense fallback={<div>...</div>}>
      <Content />
    </Suspense>
  );
}

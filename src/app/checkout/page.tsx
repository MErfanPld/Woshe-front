'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS } from '@/data/data';
import { useCartStore } from '@/stores/cartStore';
import { useOrderStore } from '@/stores/orderStore';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCartStore();
  const createOrder = useOrderStore((s) => s.create);
  const [form, setForm] = useState<any>({});
  const total = items.reduce((sum, i) => {
    const p = PRODUCTS.find((x: any) => x.slug === i.slug);
    return sum + (p?.price || 0) * i.qty;
  }, 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = createOrder({
      items: items.map((i) => ({ slug: i.slug, qty: i.qty, option: i.option })),
      total,
      ...form,
    });
    clear();
    router.push(`/order-success?id=${order.id}`);
  };

  const set = (k: string, v: string) => setForm((f: any) => ({ ...f, [k]: v }));

  return (
    <div className="wrap" style={{ paddingTop: '7rem', paddingBottom: '6rem', maxWidth: 800, margin: '0 auto' }}>
      <h1>تکمیل سفارش</h1>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input placeholder="نام و نام خانوادگی" required onChange={(e) => set('customerName', e.target.value)} />
        <input placeholder="شماره موبایل" required onChange={(e) => set('customerMobile', e.target.value)} />
        <input placeholder="ایمیل" onChange={(e) => set('customerEmail', e.target.value)} />
        <input placeholder="نام گیرنده" required onChange={(e) => set('recipient', e.target.value)} />
        <input placeholder="موبایل گیرنده" required onChange={(e) => set('recipientMobile', e.target.value)} />
        <input placeholder="استان" required onChange={(e) => set('province', e.target.value)} />
        <input placeholder="شهر" required onChange={(e) => set('city', e.target.value)} />
        <input placeholder="آدرس کامل" required onChange={(e) => set('address', e.target.value)} />
        <input placeholder="پلاک" onChange={(e) => set('plate', e.target.value)} />
        <input placeholder="واحد" onChange={(e) => set('unit', e.target.value)} />
        <input placeholder="کد پستی" onChange={(e) => set('postal', e.target.value)} />
        <textarea placeholder="توضیحات" onChange={(e) => set('notes', e.target.value)} />
        <input type="date" required onChange={(e) => set('date', e.target.value)} />
        <select onChange={(e) => set('timeSlot', e.target.value)}>
          <option value="9-12">۹ تا ۱۲</option>
          <option value="12-15">۱۲ تا ۱۵</option>
          <option value="15-18">۱۵ تا ۱۸</option>
          <option value="18-21">۱۸ تا ۲۱</option>
        </select>
        <div>مبلغ نهایی: {new Intl.NumberFormat('fa-IR').format(total)} تومان</div>
        <button type="submit">ثبت سفارش نمایشی</button>
      </form>
      <p style={{ marginTop: '1rem' }}>هیچ پرداخت واقعی انجام نمی‌شود.</p>
    </div>
  );
}

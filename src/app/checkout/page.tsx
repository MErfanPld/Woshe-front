'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS } from '@/data/data';
import { useCartStore } from '@/stores/cartStore';
import { useOrderStore } from '@/stores/orderStore';
import { useAuthStore } from '@/stores/authStore';

const MOBILE_RE = /^09\d{9}$/;

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v);
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const createOrder = useOrderStore((s) => s.create);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const total = items.reduce((sum, i) => {
    const p = PRODUCTS.find((x: any) => x.slug === i.slug);
    return sum + (p?.price || 0) * i.qty;
  }, 0);

  if (items.length === 0) {
    return (
      <section className="wrap cart-wrap">
        <div className="cart-head">
          <span className="eyebrow">Checkout</span>
          <h1>تکمیل سفارش</h1>
        </div>
        <div className="cart-empty">
          <p>سبد خرید شما خالی است.</p>
          <Link className="c-link" href="/bouquets">مشاهده محصولات</Link>
        </div>
      </section>
    );
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    const formEl = e.currentTarget;
    const data = Object.fromEntries(new FormData(formEl).entries()) as Record<string, string>;

    if (!MOBILE_RE.test((data.customerMobile || '').trim()) || !MOBILE_RE.test((data.recipientMobile || '').trim())) {
      setError('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.');
      formEl.reportValidity();
      return;
    }
    if (!data.date) {
      setError('تاریخ تحویل را انتخاب کنید.');
      formEl.reportValidity();
      return;
    }
    setError('');
    setLoading(true);
    window.setTimeout(() => {
      const order = createOrder({
        items: items.map((i) => ({ slug: i.slug, qty: i.qty, option: i.option })),
        total,
        customerName: data.customerName,
        customerMobile: data.customerMobile,
        customerEmail: data.customerEmail,
        recipient: data.recipient,
        recipientMobile: data.recipientMobile,
        province: data.province,
        city: data.city,
        address: data.address,
        plate: data.plate,
        unit: data.unit,
        postal: data.postal,
        notes: data.notes,
        date: data.date,
        timeSlot: data.timeSlot,
      });
      clear();
      router.push(`/order-success?id=${order.id}`);
    }, 500);
  };

  return (
    <section className="wrap checkout-wrap cart-wrap">
      <div className="cart-head">
        <span className="eyebrow">Checkout</span>
        <h1>تکمیل سفارش</h1>
      </div>

      <form className="checkout-form" onSubmit={submit} noValidate>
        <div className={`form-msg${error ? ' is-error' : ''}`} role="alert" aria-live="polite">{error}</div>

        <fieldset className="checkout-section">
          <h2>اطلاعات مشتری</h2>
          <div className="field">
            <label htmlFor="co-name">نام و نام خانوادگی</label>
            <input id="co-name" name="customerName" defaultValue={user?.name || ''} required autoComplete="name" />
          </div>
          <div className="field field-ltr">
            <label htmlFor="co-mobile">شماره موبایل</label>
            <input id="co-mobile" name="customerMobile" type="tel" inputMode="numeric" maxLength={11} defaultValue={user?.mobile || ''} required autoComplete="tel" />
          </div>
          <div className="field field-ltr">
            <label htmlFor="co-email">ایمیل</label>
            <input id="co-email" name="customerEmail" type="email" autoComplete="email" />
          </div>
        </fieldset>

        <fieldset className="checkout-section">
          <h2>اطلاعات تحویل</h2>
          <div className="field">
            <label htmlFor="co-recipient">نام گیرنده</label>
            <input id="co-recipient" name="recipient" required />
          </div>
          <div className="field field-ltr">
            <label htmlFor="co-rmobile">موبایل گیرنده</label>
            <input id="co-rmobile" name="recipientMobile" type="tel" inputMode="numeric" maxLength={11} required />
          </div>
          <div className="field">
            <label htmlFor="co-province">استان</label>
            <input id="co-province" name="province" defaultValue="تهران" required />
          </div>
          <div className="field">
            <label htmlFor="co-city">شهر</label>
            <input id="co-city" name="city" defaultValue="تهران" required />
          </div>
          <div className="field">
            <label htmlFor="co-address">آدرس کامل</label>
            <input id="co-address" name="address" required />
          </div>
          <div className="field">
            <label htmlFor="co-plate">پلاک</label>
            <input id="co-plate" name="plate" inputMode="numeric" />
          </div>
          <div className="field">
            <label htmlFor="co-unit">واحد</label>
            <input id="co-unit" name="unit" inputMode="numeric" />
          </div>
          <div className="field">
            <label htmlFor="co-postal">کد پستی</label>
            <input id="co-postal" name="postal" inputMode="numeric" maxLength={10} />
          </div>
          <div className="field">
            <label htmlFor="co-notes">توضیحات</label>
            <input id="co-notes" name="notes" />
          </div>
        </fieldset>

        <fieldset className="checkout-section">
          <h2>زمان ارسال</h2>
          <div className="field">
            <label htmlFor="co-date">تاریخ تحویل</label>
            <input id="co-date" name="date" type="date" required />
          </div>
          <div className="field">
            <label htmlFor="co-slot">بازه زمانی</label>
            <select id="co-slot" name="timeSlot" defaultValue="9-12">
              <option value="9-12">۹ تا ۱۲</option>
              <option value="12-15">۱۲ تا ۱۵</option>
              <option value="15-18">۱۵ تا ۱۸</option>
              <option value="18-21">۱۸ تا ۲۱</option>
            </select>
          </div>
        </fieldset>

        <fieldset className="checkout-section">
          <h2>مرور سفارش</h2>
          <div className="checkout-items">
            {items.map((i) => {
              const p = PRODUCTS.find((x: any) => x.slug === i.slug);
              return (
                <div className="checkout-item" key={i.slug + (i.option || '')}>
                  <span>{p?.name} {i.option ? `(${i.option})` : ''} × {i.qty}</span>
                  <span>{money((p?.price || 0) * i.qty)} تومان</span>
                </div>
              );
            })}
          </div>
          <div className="checkout-total"><span>هزینه ارسال (نمایشی)</span><span>۰ تومان</span></div>
          <div className="checkout-total"><span>مبلغ نهایی</span><b>{money(total)} تومان</b></div>
        </fieldset>

        <button type="submit" className={`form-btn${loading ? ' is-loading' : ''}`} disabled={loading}>
          {loading ? 'در حال ثبت…' : 'ثبت سفارش نمایشی'}
        </button>
        <p className="auth-note">هیچ پرداخت واقعی انجام نمی‌شود؛ این سفارش فقط در همین مرورگر ذخیره می‌شود.</p>
      </form>
    </section>
  );
}

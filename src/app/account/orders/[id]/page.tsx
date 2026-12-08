'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useOrderStore, ORDER_STATUSES } from '@/stores/orderStore';
import { PRODUCTS } from '@/data/data';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v);
}

export default function OrderDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { ready } = useRequireAuth();
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id));
  if (!ready) return null;

  if (!order) {
    return (
      <AccountLayout>
        <h1>جزئیات سفارش</h1>
        <p className="acc-empty">سفارش یافت نشد. <Link className="acc-link" href="/account/orders">بازگشت به سفارش‌ها</Link></p>
      </AccountLayout>
    );
  }

  const status = ORDER_STATUSES.find((s) => s.key === order.status)?.label || order.status;

  return (
    <AccountLayout>
      <h1>جزئیات سفارش</h1>
      <div className="acc-order-meta">
        <div><span>شماره سفارش</span><b dir="ltr">{order.id}</b></div>
        <div><span>تاریخ ثبت</span><b>{new Date(order.createdAt).toLocaleDateString('fa-IR')}</b></div>
        <div><span>وضعیت</span><b>{status}</b></div>
        <div><span>مبلغ کل</span><b>{money(order.total)} تومان</b></div>
      </div>

      <section className="acc-section">
        <h2>محصولات</h2>
        <div className="acc-list">
          {order.items.map((i, idx) => {
            const p = PRODUCTS.find((x: any) => x.slug === i.slug);
            return (
              <div className="acc-order-row" key={idx}>
                <span dir="ltr">{p?.name || i.slug}</span>
                <span>{i.option || '—'}</span>
                <span>تعداد {i.qty}</span>
                <span>{money((p?.price || 0) * i.qty)} تومان</span>
                <Link href={`/product/${i.slug}`}>مشاهده</Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="acc-section">
        <h2>اطلاعات تحویل</h2>
        <p className="acc-empty">
          گیرنده: {order.recipient} ({order.recipientMobile})
          <br />
          نشانی: {order.province}، {order.city}، {order.address}، پلاک {order.plate}
          {order.unit ? `، واحد ${order.unit}` : ''}
          {order.postal ? `، کد پستی ${order.postal}` : ''}
          <br />
          زمان تحویل: {order.date} — {order.timeSlot}
        </p>
      </section>

      <Link className="acc-link" href="/account/orders">بازگشت به سفارش‌ها</Link>
    </AccountLayout>
  );
}

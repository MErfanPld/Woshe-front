'use client';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useOrderStore, ORDER_STATUSES } from '@/stores/orderStore';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v);
}

export default function OrdersPage() {
  const { ready } = useRequireAuth();
  const orders = useOrderStore((s) => s.orders);
  if (!ready) return null;

  return (
    <AccountLayout>
      <h1>سفارش‌های من</h1>
      {orders.length === 0 ? (
        <p className="acc-empty">سفارشی ثبت نشده است. <Link className="acc-link" href="/bouquets">مشاهده محصولات</Link></p>
      ) : (
        <div className="acc-list">
          {orders.map((o) => (
            <Link key={o.id} href={`/account/orders/${o.id}`} className="acc-order-row">
              <span dir="ltr">{o.id}</span>
              <span>{new Date(o.createdAt).toLocaleDateString('fa-IR')}</span>
              <span>{o.items.length} محصول</span>
              <span>{money(o.total)} تومان</span>
              <span className="acc-status">{ORDER_STATUSES.find((s) => s.key === o.status)?.label || o.status}</span>
            </Link>
          ))}
        </div>
      )}
    </AccountLayout>
  );
}

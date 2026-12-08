'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';
import { useOrderStore, ORDER_STATUSES } from '@/stores/orderStore';

export default function OrdersPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const orders = useOrderStore((s) => s.orders);
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  if (!user) return null;
  return (
    <AccountLayout>
      <h1>سفارش‌های من</h1>
      {orders.length === 0 ? <p className="acc-empty">سفارشی ثبت نشده است.</p> : (
        <div className="acc-list">
          {orders.map((o) => (
            <div key={o.id} className="acc-order-row">
              <span>{o.id}</span>
              <span>{new Date(o.createdAt).toLocaleDateString('fa-IR')}</span>
              <span>{o.items.length} محصول</span>
              <span>{new Intl.NumberFormat('fa-IR').format(o.total)} تومان</span>
              <Link href={`/account/orders/${o.id}`}>مشاهده</Link>
            </div>
          ))}
        </div>
      )}
    </AccountLayout>
  );
}

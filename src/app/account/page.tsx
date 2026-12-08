'use client';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useOrderStore, ORDER_STATUSES } from '@/stores/orderStore';

export default function AccountDashboard() {
  const { user, ready } = useRequireAuth();
  const orders = useOrderStore((s) => s.orders);
  if (!ready) return null;

  const last = orders[0];
  return (
    <AccountLayout>
      <h1>داشبورد</h1>
      <p className="acc-welcome">خوش آمدید {user?.name}</p>
      <div className="acc-cards">
        <div className="acc-card"><span>تعداد سفارش‌ها</span><b>{orders.length}</b></div>
        <div className="acc-card"><span>آخرین سفارش</span><b dir="ltr">{last?.id || '—'}</b></div>
        <div className="acc-card">
          <span>وضعیت آخرین سفارش</span>
          <b>{last ? ORDER_STATUSES.find((s) => s.key === last.status)?.label || last.status : '—'}</b>
        </div>
      </div>
      <div className="acc-quick">
        <Link href="/account/orders">سفارش‌ها</Link>
        <Link href="/account/addresses">آدرس‌ها</Link>
        <Link href="/account/profile">پروفایل</Link>
        <Link href="/account/wishlist">علاقه‌مندی‌ها</Link>
      </div>
    </AccountLayout>
  );
}

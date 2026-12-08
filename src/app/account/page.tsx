'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';
import { useOrderStore } from '@/stores/orderStore';

export default function AccountDashboard() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const orders = useOrderStore((s) => s.orders);
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  if (!user) return null;
  return (
    <AccountLayout>
      <h1>داشبورد</h1>
      <p>خوش آمدید {user.name}</p>
      <div className="acc-cards">
        <div className="acc-card"><span>تعداد سفارش‌ها</span><b>{orders.length}</b></div>
        <div className="acc-card"><span>آخرین سفارش</span><b>{orders[0]?.id || '-'}</b></div>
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

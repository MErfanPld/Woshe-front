'use client';
import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';
import { useOrderStore } from '@/stores/orderStore';
import { PRODUCTS } from '@/data/data';

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const user = useAuthStore((s) => s.user);
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id));
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  if (!user) return null;
  if (!order) return <AccountLayout><p>سفارش یافت نشد.</p></AccountLayout>;
  return (
    <AccountLayout>
      <h1>جزئیات سفارش</h1>
      <p>شماره سفارش: {order.id}</p>
      <p>تاریخ: {new Date(order.createdAt).toLocaleDateString('fa-IR')}</p>
      <p>وضعیت: {order.status}</p>
      <p>مبلغ کل: {new Intl.NumberFormat('fa-IR').format(order.total)} تومان</p>
      <div>
        {order.items.map((i, idx) => {
          const p = PRODUCTS.find((x: any) => x.slug === i.slug);
          return <div key={idx}>{p?.name} × {i.qty} — {new Intl.NumberFormat('fa-IR').format((p?.price || 0) * i.qty)}</div>;
        })}
      </div>
      <p>گیرنده: {order.recipient}</p>
      <p>آدرس: {order.address}</p>
    </AccountLayout>
  );
}

'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AccountLayout from '@/components/account/AccountLayout';
import { useAuthStore } from '@/stores/authStore';

export default function SettingsPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  useEffect(() => { if (!user) router.push('/login'); }, [user, router]);
  if (!user) return null;
  return (
    <AccountLayout>
      <h1>تنظیمات حساب</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
        <input type="password" placeholder="رمز عبور فعلی" />
        <input type="password" placeholder="رمز عبور جدید" />
        <button onClick={() => alert('رمز عبور (نمایشی) به‌روزرسانی شد.')}>ذخیره</button>
        <button onClick={() => { logout(); window.location.href = '/'; }}>خروج از حساب</button>
      </div>
    </AccountLayout>
  );
}

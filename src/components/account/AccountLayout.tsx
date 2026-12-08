'use client';
import Link from 'next/link';
import { useAuthStore } from '@/stores/authStore';

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  return (
    <div className="acc-wrap">
      <div className="acc-container">
        <aside className="acc-sidebar">
          <div className="acc-user">
            <div className="acc-avatar">{(user?.name || 'U').charAt(0)}</div>
            <div>
              <b>{user?.name || 'کاربر'}</b>
              <span>{user?.mobile}</span>
            </div>
          </div>
          <nav className="acc-nav">
            <Link href="/account">داشبورد</Link>
            <Link href="/account/orders">سفارش‌های من</Link>
            <Link href="/account/profile">اطلاعات شخصی</Link>
            <Link href="/account/addresses">آدرس‌های من</Link>
            <Link href="/account/wishlist">علاقه‌مندی‌ها</Link>
            <Link href="/account/settings">تنظیمات حساب</Link>
            <button onClick={() => { logout(); window.location.href = '/'; }}>خروج</button>
          </nav>
        </aside>
        <main className="acc-main">{children}</main>
      </div>
    </div>
  );
}

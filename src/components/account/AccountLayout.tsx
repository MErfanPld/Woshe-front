'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

const LINKS = [
  { href: '/account', label: 'داشبورد' },
  { href: '/account/orders', label: 'سفارش‌های من' },
  { href: '/account/profile', label: 'اطلاعات شخصی' },
  { href: '/account/addresses', label: 'آدرس‌های من' },
  { href: '/account/wishlist', label: 'علاقه‌مندی‌ها' },
  { href: '/account/settings', label: 'تنظیمات حساب' },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const pathname = usePathname();

  return (
    <div className="acc-wrap wrap">
      <div className="acc-container">
        <aside className="acc-sidebar">
          <div className="acc-user">
            <div className="acc-avatar">{(user?.name || 'U').charAt(0)}</div>
            <div>
              <b>{user?.name || 'کاربر'}</b>
              <span dir="ltr">{user?.mobile}</span>
            </div>
          </div>
          <nav className="acc-nav" aria-label="بخش‌های حساب کاربری">
            {LINKS.map((l) => {
              const active = l.href === '/account' ? pathname === l.href : pathname.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className={active ? 'is-active' : ''} aria-current={active ? 'page' : undefined}>
                  {l.label}
                </Link>
              );
            })}
            <button
              type="button"
              className="acc-logout"
              onClick={() => {
                logout();
                window.location.href = '/';
              }}
            >
              خروج
            </button>
          </nav>
        </aside>
        <div className="acc-main">{children}</div>
      </div>
    </div>
  );
}

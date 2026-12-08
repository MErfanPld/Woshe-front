'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Shared shell for /login and /register — matches woshe.co/auth layout. */
export default function AuthShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === '/login';

  useEffect(() => {
    document.body.dataset.page = 'auth';
    return () => {
      delete document.body.dataset.page;
    };
  }, []);

  return (
    <div className="auth-page">
      <div className="auth-box">
        <Link className="auth-logo" href="/" aria-label="استودیو گل وشه">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/general/logo.png" alt="استودیو گل وشه" width={96} height={73} />
        </Link>

        <div className="auth-card">
          <nav className="auth-tabs" aria-label="ورود یا ثبت‌نام">
            <Link href="/login" className={isLogin ? 'is-active' : ''} aria-current={isLogin ? 'page' : undefined}>
              ورود
            </Link>
            <Link href="/register" className={!isLogin ? 'is-active' : ''} aria-current={!isLogin ? 'page' : undefined}>
              ثبت‌نام
            </Link>
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}

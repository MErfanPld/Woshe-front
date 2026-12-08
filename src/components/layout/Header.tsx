'use client';
import Link from 'next/link';
import { useCartStore } from '@/stores/cartStore';
import { SITE, MENU } from '@/data/data';

export default function Header() {
  const count = useCartStore((s) => s.items.reduce((a, b) => a + b.qty, 0));
  return (
    <div id="site-header">
      <header className="bar" id="site-bar">
        <Link className="wordmark" href="/" aria-label={SITE.name}>{SITE.wordmark}</Link>
        <nav className="dnav" aria-label="منوی اصلی">
          <ul className="dnav-list">
            {MENU.map((item: any, i: number) => {
              const hasSub = Boolean(item.children?.length || item.columns?.length);
              if (!hasSub) {
                return (
                  <li className="dnav-item" key={i}>
                    <Link className="dnav-link" href={item.href}>{item.latin ? <span className="dir-ltr">{item.label}</span> : item.label}</Link>
                  </li>
                );
              }
              if (item.columns) {
                return (
                  <li className="dnav-item has-mega" key={i}>
                    <span className="dnav-link" tabIndex={0} role="button" aria-haspopup="true">{item.latin ? <span className="dir-ltr">{item.label}</span> : item.label}</span>
                    <div className="dnav-mega">
                      <div className="dnav-mega-inner">
                        {item.columns.map((col: any, ci: number) => (
                          <div className="dnav-mega-col" key={ci}>
                            <Link className="dnav-mega-h" href={col.links?.[0]?.href || item.href}>{col.head}</Link>
                            {col.links?.map((l: any, li: number) => (
                              <Link className="dnav-mega-link" href={l.href} key={li}>{l.label}</Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li className="dnav-item has-dd" key={i}>
                  <Link className="dnav-link" href={item.href}>{item.latin ? <span className="dir-ltr">{item.label}</span> : item.label}</Link>
                  <ul className="dnav-dd">
                    {item.children?.map((c: any, ci: number) => (
                      <li key={ci}><Link href={c.href}>{c.label}</Link></li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="icons">
          <a href="tel:+989126489915" aria-label="تماس تلفنی">📞</a>
          <Link href="/search" aria-label="جست‌وجو">🔍</Link>
          <Link href="/cart" aria-label="سبد خرید">
            🛍
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
          <Link href="/account" aria-label="حساب کاربری">👤</Link>
        </div>
      </header>
    </div>
  );
}

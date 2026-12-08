'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/stores/cartStore';
import { SITE, MENU } from '@/data/data';
import Icon from '@/components/ui/Icon';

export default function Header() {
  const count = useCartStore((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const bar = document.getElementById('site-bar');
    if (!bar) return;
    const onScroll = () => bar.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen);
  }, [menuOpen]);

  return (
    <>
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
            <a href="tel:+989126489915" aria-label="تماس تلفنی"><Icon name="phone" /></a>
            <Link href="/search" aria-label="جست‌وجو"><Icon name="search" /></Link>
            <button type="button" className="menu-toggle" aria-label="منو" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
            <Link href="/cart" aria-label="سبد خرید">
              <Icon name="bag" />
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>
            <Link href="/account" aria-label="حساب کاربری"><Icon name="user" /></Link>
          </div>
        </header>
      </div>

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}>
          <div className="overlay-scrim" />
          <aside className="menu-panel" role="dialog" aria-modal="true" aria-label="منوی اصلی" onClick={(e) => e.stopPropagation()}>
            <div className="menu-head">
              <span className="eyebrow">WOSHE MENU</span>
              <button type="button" className="menu-close" aria-label="بستن منو" onClick={() => setMenuOpen(false)}>
                <Icon name="close" />
              </button>
            </div>
            <nav className="menu-body">
              <ul className="menu-list">
                {MENU.map((item: any, idx: number) => {
                  const hasSub = Boolean(item.children?.length || item.columns?.length);
                  const label = item.latin ? <span className="dir-ltr">{item.label}</span> : item.label;
                  if (!hasSub) {
                    return <li key={idx}><Link className="menu-row" href={item.href}>{label}</Link></li>;
                  }
                  const sub = item.columns
                    ? item.columns.map((col: any, ci: number) => (
                        <div key={ci}>
                          <span className="sub-head">{col.head}</span>
                          <ul>{col.links?.map((l: any, li: number) => <li key={li}><Link href={l.href}>{l.label}</Link></li>)}</ul>
                        </div>
                      ))
                    : <div><ul>{item.children?.map((l: any, li: number) => <li key={li}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>;
                  return (
                    <li key={idx} data-menu-item>
                      <details>
                        <summary className="menu-row" aria-expanded="false">
                          {label}
                          <span className="chev" aria-hidden="true"></span>
                        </summary>
                        <div className="menu-sub">{sub}</div>
                      </details>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="menu-foot">
              <a href="tel:+989126489915" dir="ltr">0912 648 9915</a>
              <a href="mailto:contact@woshe.co" dir="ltr">contact@woshe.co</a>
              <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

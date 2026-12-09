'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCartStore } from '@/stores/cartStore';
import { SITE, MENU } from '@/data/data';
import Icon from '@/components/ui/Icon';

const SUGGESTIONS = ['Burgundy', 'VIP', 'دسته گل', 'باکس گل', 'گلدان'];

export default function Header() {
  const count = useCartStore((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [openSub, setOpenSub] = useState<number | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  // Several menu entries share an href; highlight only the first match.
  const activeIndex = MENU.findIndex((item: any) =>
    pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/'))
  );

  useEffect(() => {
    const bar = document.getElementById('site-bar');
    if (!bar) return;
    const onScroll = () => bar.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    const id = window.setTimeout(() => searchInput.current?.focus(), 60);
    return () => window.clearTimeout(id);
  }, [searchOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle('wm-lock', menuOpen);
    document.documentElement.classList.toggle('npss-lock', searchOpen);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); setSearchOpen(false); }
      if (e.key === '/' && !searchOpen && !(e.target as HTMLElement)?.matches('input, textarea')) {
        e.preventDefault(); setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <header className="bar" id="site-bar">
        <Link className="wordmark" href="/" aria-label={SITE.wordmark}>{SITE.wordmark}</Link>

        <nav className="dnav" aria-label="منوی اصلی">
          <ul className="dnav-list">
            {MENU.map((item: any, i: number) => {
              const hasSub = Boolean(item.children?.length || item.columns?.length);
              const active = i === activeIndex;
              if (!hasSub) {
                return (
                  <li className="dnav-item" key={i}>
                    <Link className={`dnav-link${active ? ' is-active' : ''}`} href={item.href}>{item.latin ? <span className="dir-ltr">{item.label}</span> : item.label}</Link>
                  </li>
                );
              }
              if (item.columns) {
                return (
                  <li className="dnav-item has-mega" key={i}>
                    <Link className={`dnav-link${active ? ' is-active' : ''}`} href={item.href} aria-haspopup="true">{item.latin ? <span className="dir-ltr">{item.label}</span> : item.label}</Link>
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
                  <Link className={`dnav-link${active ? ' is-active' : ''}`} href={item.href} aria-haspopup="true">{item.latin ? <span className="dir-ltr">{item.label}</span> : item.label}</Link>
                  <ul className="dnav-dd">
                    {item.children?.map((c: any, ci: number) => (
                      <li className="dnav-dd-item" key={ci}><Link className="dnav-dd-link" href={c.href}>{c.label}</Link></li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="icons">
          <a href={`tel:${SITE.phones[0].tel}`} aria-label="تماس تلفنی"><Icon name="phone" /></a>
          <button type="button" className="npss-toggle" aria-label="جستجو" aria-expanded={searchOpen} onClick={() => setSearchOpen(true)}>
            <Icon name="search" />
          </button>
          <button type="button" className="menu-toggle" aria-label="منو" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </button>
          <Link href="/cart" aria-label="سبد خرید">
            <Icon name="bag" />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
          <Link href="/account" aria-label="حساب کاربری"><Icon name="user" /></Link>
        </div>
      </header>

      {/* ---------------- Search panel ---------------- */}
      <div className={`npss${searchOpen ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label="جستجو" aria-hidden={!searchOpen}>
        <div className="npss-scrim" onClick={() => setSearchOpen(false)} />
        <div className="npss-bar">
          <form className="npss-form" role="search" onSubmit={submitSearch}>
            <button className="npss-go" type="submit" aria-label="جستجو"><Icon name="search" /></button>
            <input
              key={searchOpen ? 'search-on' : 'search-off'}
              className="npss-input"
              type="search"
              name="q"
              placeholder="جستجو…"
              autoComplete="off"
              value={query}
              autoFocus={searchOpen}
              onChange={(e) => setQuery(e.target.value)}
              ref={searchInput}
            />
            <button className="npss-x" type="button" aria-label="بستن جستجو" onClick={() => setSearchOpen(false)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            </button>
          </form>
          <div className="npss-results">
            <div className="npss-scroll">
              <p className="npss-pop">جستجوهای پرطرفدار</p>
              <div className="npss-chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => { setQuery(s); setSearchOpen(false); router.push(`/search?q=${encodeURIComponent(s)}`); }}>{s}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Mobile menu ---------------- */}
      <div className={`wm-m${menuOpen ? ' is-open' : ''}`} id="wm-m" role="dialog" aria-modal="true" aria-label="منوی اصلی" aria-hidden={!menuOpen}>
        <div className="wm-m-bar">
          <button className="wm-m-close" type="button" aria-label="بستن منو" onClick={() => setMenuOpen(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="wm-m-body">
          <ul className="wm-m-list wm-m-d1">
            {MENU.map((item: any, idx: number) => {
              const hasSub = Boolean(item.children?.length || item.columns?.length);
              const label = item.latin ? <span dir="ltr">{item.label}</span> : item.label;
              if (!hasSub) {
                return (
                  <li className="wm-m-item" key={idx} style={{ '--i': idx } as React.CSSProperties}>
                    <Link className="wm-m-link" href={item.href}>{label}</Link>
                  </li>
                );
              }
              const open = openSub === idx;
              return (
                <li className="wm-m-item has-sub" key={idx} style={{ '--i': idx } as React.CSSProperties}>
                  <div className="wm-m-row">
                    <Link className="wm-m-link" href={item.href}>{label}</Link>
                    <button type="button" className="wm-m-toggle" aria-expanded={open} aria-label={item.label} onClick={() => setOpenSub(open ? null : idx)}>
                      <svg className="wm-chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <div className={`wm-m-sub${open ? ' is-open' : ''}`}>
                    <div className="wm-m-sub-inner">
                      {item.columns ? (
                        <ul className="wm-m-list wm-m-d2">
                          {item.columns.map((col: any, ci: number) => (
                            <li className="wm-m-item has-sub" key={ci}>
                              <div className="wm-m-row">
                                <Link className="wm-m-link" href={col.links?.[0]?.href || item.href}>{col.head}</Link>
                              </div>
                              <ul className="wm-m-list wm-m-d3">
                                {col.links?.map((l: any, li: number) => (
                                  <li className="wm-m-item" key={li}><Link className="wm-m-link" href={l.href}>{l.label}</Link></li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="wm-m-list wm-m-d2">
                          {item.children?.map((c: any, ci: number) => (
                            <li className="wm-m-item" key={ci}><Link className="wm-m-link" href={c.href}>{c.label}</Link></li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

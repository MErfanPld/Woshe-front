/* =========================================================
   هدر ثابت سایت
   ========================================================= */
import { SITE, MENU } from '../data.js';
import { icon } from './ui.js';
import { openMenu, closeMenu, isMenuOpen } from './navigation.js';
import { openSearch, closeSearch, isSearchOpen } from './search.js';
import { openCart, closeCart, isCartOpen, updateCartCount, onCartChange } from './cart.js';
import { escapeHtml } from './ui.js';

function desktopItemHtml(item) {
  const label = item.latin
    ? `<span class="dir-ltr">${escapeHtml(item.label)}</span>`
    : escapeHtml(item.label);

  const hasSub = Boolean(item.children?.length || item.columns?.length);

  if (!hasSub) {
    return `<li class="dnav-item"><a class="dnav-link" href="${item.href}" data-link>${label}</a></li>`;
  }

  if (item.columns) {
    return `
      <li class="dnav-item has-mega">
        <span class="dnav-link" tabindex="0" role="button" aria-haspopup="true">${label}</span>
        <div class="dnav-mega">
          <div class="dnav-mega-inner">
            ${item.columns
              .map(
                (col) => `
              <div class="dnav-mega-col">
                <a class="dnav-mega-h" href="${col.links?.[0]?.href || item.href}" data-link>${escapeHtml(col.head)}</a>
                ${col.links
                  .map((l) => `<a class="dnav-mega-link" href="${l.href}" data-link>${escapeHtml(l.label)}</a>`)
                  .join('')}
              </div>`
              )
              .join('')}
          </div>
        </div>
      </li>`;
  }

  return `
    <li class="dnav-item has-dd">
      <a class="dnav-link" href="${item.href}" data-link>${label}</a>
      <ul class="dnav-dd">
        ${item.children
          .map((c) => `<li><a href="${c.href}" data-link>${escapeHtml(c.label)}</a></li>`)
          .join('')}
      </ul>
    </li>`;
}

export function desktopNavHtml() {
  return MENU.map(desktopItemHtml).join('');
}

export function headerHtml() {
  return `
    <header class="bar" id="site-bar">
      <a class="wordmark" href="/" data-link aria-label="${SITE.name}">${SITE.wordmark}</a>
      <nav class="dnav" aria-label="منوی اصلی">
        <ul class="dnav-list">${desktopNavHtml()}</ul>
      </nav>
      <div class="icons">
        <a href="tel:+989126489915" aria-label="تماس تلفنی">${icon('phone')}</a>
        <button type="button" data-action="search" aria-label="جست‌وجو">${icon('search')}</button>
        <button type="button" class="menu-toggle" data-action="menu" aria-label="منو">${icon('menu')}</button>
        <button type="button" data-action="cart" aria-label="سبد خرید">
          ${icon('bag')}
          <span class="cart-count" data-cart-count hidden>۰</span>
        </button>
        <a href="/account" data-link aria-label="حساب کاربری">${icon('user')}</a>
      </div>
    </header>`;
}

export function mountHeader() {
  const host = document.getElementById('site-header');
  if (!host) return;

  host.innerHTML = headerHtml();
  const bar = host.querySelector('#site-bar');

  host.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'menu') {
      if (isMenuOpen()) closeMenu();
      else openMenu();
    }
    if (action === 'search') {
      if (isSearchOpen()) closeSearch();
      else openSearch();
    }
    if (action === 'cart') {
      if (isCartOpen()) closeCart();
      else openCart();
    }
  });

  const onScroll = () => {
    bar.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  updateCartCount();
  onCartChange(() => updateCartCount());

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (isMenuOpen()) closeMenu();
    if (isSearchOpen()) closeSearch();
    if (isCartOpen()) closeCart();
  });
}

export function setHeaderTheme(theme) {
  const host = document.getElementById('site-header');
  if (host) host.style.color = '';
  document.body.classList.remove('theme-dark', 'theme-light');
  document.body.classList.add(theme);
}

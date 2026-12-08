/* =========================================================
   هدر ثابت سایت
   ========================================================= */
import { SITE } from '../data.js';
import { icon } from './ui.js';
import { openMenu, closeMenu, isMenuOpen } from './navigation.js';
import { openSearch, closeSearch, isSearchOpen } from './search.js';
import { openCart, closeCart, isCartOpen, updateCartCount, onCartChange } from './cart.js';

export function headerHtml() {
  return `
    <header class="bar" id="site-bar">
      <a class="wordmark" href="/" data-link aria-label="${SITE.name}">${SITE.wordmark}</a>
      <div class="icons">
        <a href="tel:+989126489915" aria-label="تماس تلفنی">${icon('phone')}</a>
        <button type="button" data-action="search" aria-label="جست‌وجو">${icon('search')}</button>
        <button type="button" data-action="menu" aria-label="منو">${icon('menu')}</button>
        <button type="button" data-action="cart" aria-label="سبد خرید">
          ${icon('bag')}
          <span class="cart-count" data-cart-count hidden>۰</span>
        </button>
        <a href="/login" data-link aria-label="حساب کاربری">${icon('user')}</a>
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

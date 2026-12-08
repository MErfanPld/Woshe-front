/* =========================================================
   سبد خرید نمایشی (بدون بک‌اند) — ذخیره در localStorage
   ========================================================= */
import { money, registerLayer, unregisterLayer } from './ui.js';
import { PRODUCTS } from '../data.js';

const KEY = 'woshe.cart.v1';
const listeners = new Set();

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* در حالت private storage ممکن است در دسترس نباشد */
  }
  listeners.forEach((fn) => fn(items));
}

export function getCart() {
  return read();
}

export function cartCount() {
  return read().reduce((sum, item) => sum + item.qty, 0);
}

export function cartTotal() {
  return read().reduce((sum, item) => sum + item.qty * item.price, 0);
}

export function addToCart(slug, qty = 1, option = '') {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return;
  const items = read();
  const key = option ? `${slug}::${option}` : slug;
  const existing = items.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    items.push({
      key,
      slug,
      name: product.name,
      price: product.price,
      image: product.image,
      option,
      qty
    });
  }
  write(items);
}

export function setQty(key, qty) {
  const items = read();
  const item = items.find((i) => i.key === key);
  if (!item) return;
  if (qty <= 0) {
    write(items.filter((i) => i.key !== key));
    return;
  }
  item.qty = qty;
  write(items);
}

export function removeItem(key) {
  write(read().filter((i) => i.key !== key));
}

export function clearCart() {
  write([]);
}

export function onCartChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/* ---------------- Drawer ---------------- */
let drawerEl = null;

function cartItemsHtml(items) {
  if (!items.length) {
    return `<p class="cart-empty">سبد خرید شما خالی است.</p>`;
  }
  return items
    .map(
      (item) => `
      <div class="cart-item" data-key="${item.key}">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <div>
          <span class="ci-name">${item.name}</span>
          ${item.option ? `<span class="ci-price">${item.option}</span>` : ''}
          <span class="ci-price">${money(item.price)} تومان</span>
          <div class="qty">
            <button type="button" data-act="dec" aria-label="کاهش تعداد">−</button>
            <span>${item.qty}</span>
            <button type="button" data-act="inc" aria-label="افزایش تعداد">+</button>
          </div>
        </div>
        <button type="button" class="ci-remove" data-act="remove">حذف</button>
      </div>`
    )
    .join('');
}

export function refreshCartDrawer() {
  if (!drawerEl) return;
  const items = read();
  drawerEl.querySelector('.cart-body').innerHTML = cartItemsHtml(items);
  drawerEl.querySelector('.cart-total b').textContent = `${money(cartTotal())} تومان`;
  drawerEl.querySelector('.cart-checkout').disabled = !items.length;
  updateCartCount();
}

export function updateCartCount() {
  const count = cartCount();
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = new Intl.NumberFormat('fa-IR').format(count);
    el.hidden = count === 0;
  });
}

export function openCart() {
  if (drawerEl) return;

  const layer = document.createElement('div');
  layer.className = 'overlay';
  layer.innerHTML = `
    <div class="overlay-scrim" data-close></div>
    <aside class="cart-panel" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <div class="menu-head">
        <span class="eyebrow">YOUR SELECTION</span>
        <button type="button" class="menu-close" data-close aria-label="بستن">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="cart-body"></div>
      <div class="cart-foot">
        <div class="cart-total"><span>مجموع</span><b>0 تومان</b></div>
        <button type="button" class="cart-checkout">ثبت سفارش نمایشی</button>
        <p class="cart-note">این نسخه بازسازی فرانت‌اند است؛ سفارش واقعی ثبت نمی‌شود.</p>
      </div>
    </aside>`;
  document.getElementById('overlay-root').appendChild(layer);
  drawerEl = layer;

  layer.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) {
      closeCart();
      return;
    }
    const act = event.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    const key = event.target.closest('.cart-item')?.dataset.key;
    const item = read().find((i) => i.key === key);
    if (!item) return;
    if (act === 'inc') setQty(key, item.qty + 1);
    if (act === 'dec') setQty(key, item.qty - 1);
    if (act === 'remove') removeItem(key);
  });

  layer.querySelector('.cart-checkout').addEventListener('click', () => {
    import('./ui.js').then(({ toast }) => {
      clearCart();
      closeCart();
      toast('سفارش نمایشی ثبت شد. در نسخه واقعی، سفارش به استودیو ارسال می‌شود.');
    });
  });

  refreshCartDrawer();
  layer.querySelector('.menu-close').focus();
  registerLayer(layer);
}

export function closeCart() {
  if (!drawerEl) return;
  const el = drawerEl;
  unregisterLayer(el);
  el.remove();
  drawerEl = null;
}

export function isCartOpen() {
  return Boolean(drawerEl);
}

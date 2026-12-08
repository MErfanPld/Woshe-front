/* =========================================================
   صفحه سبد خرید
   ========================================================= */
import { getCart, setQty, removeItem, cartTotal, clearCart } from '../components/cart.js';
import { PRODUCTS } from '../data.js';
import { money, escapeHtml, toast } from '../components/ui.js';
import { navigate } from '../router.js';

export function title() {
  return 'سبد خرید | استودیو گل وشه';
}

export function render() {
  const items = getCart();
  return `
    <section class="wrap" style="padding-top:8rem;padding-bottom:6rem">
      <div class="c-hero-in" style="text-align:center;margin-bottom:3rem">
        <span class="eyebrow">Your Selection</span>
        <h1>سبد خرید</h1>
      </div>
      ${items.length ? `
        <div class="cart-page">
          <div class="cart-page-list">
            ${items.map((it) => `
              <div class="cart-item" data-key="${it.key}">
                <img src="${it.image}" alt="${escapeHtml(it.name)}" />
                <div>
                  <span class="ci-name">${escapeHtml(it.name)}</span>
                  ${it.option ? `<span class="ci-price">${escapeHtml(it.option)}</span>` : ''}
                  <span class="ci-price">${money(it.price)} تومان</span>
                  <div class="qty">
                    <button type="button" data-act="dec">−</button>
                    <span>${it.qty}</span>
                    <button type="button" data-act="inc">+</button>
                  </div>
                </div>
                <button type="button" class="ci-remove" data-act="remove">حذف</button>
              </div>
            `).join('')}
          </div>
          <div class="cart-page-foot">
            <div class="cart-total"><span>مجموع</span><b>${money(cartTotal())} تومان</b></div>
            <button type="button" class="form-btn" id="cart-checkout-btn">ادامه و تکمیل سفارش</button>
            <button type="button" class="form-btn" id="cart-clear-btn" style="background:transparent;color:var(--ink);border:1px solid var(--ink)">خالی کردن سبد</button>
          </div>
        </div>
      ` : `<p class="p-empty">سبد خرید شما خالی است. <a href="/bouquets" data-link>مشاهده محصولات</a></p>`}
    </section>`;
}

export function mount() {
  const root = document.querySelector('.cart-page');
  if (!root) return;
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (btn) {
      const key = btn.closest('.cart-item')?.dataset.key;
      const item = getCart().find((i) => i.key === key);
      if (!item) return;
      const act = btn.dataset.act;
      if (act === 'inc') setQty(key, item.qty + 1);
      if (act === 'dec') setQty(key, item.qty - 1);
      if (act === 'remove') removeItem(key);
      navigate('/cart');
      return;
    }
    if (e.target.closest('#cart-checkout-btn')) {
      if (!getCart().length) return;
      navigate('/checkout');
    }
    if (e.target.closest('#cart-clear-btn')) {
      clearCart();
      toast('سبد خرید خالی شد.');
      navigate('/cart');
    }
  });
}

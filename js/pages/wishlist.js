/* =========================================================
   علاقه‌مندی‌ها
   ========================================================= */
import { getWishlist, removeFromWishlist } from '../services/wishlist.js';
import { PRODUCTS } from '../data.js';
import { money, escapeHtml, toast } from '../components/ui.js';
import { addToCart, openCart } from '../components/cart.js';
import { navigate } from '../router.js';

export function title() {
  return 'علاقه‌مندی‌ها | استودیو گل وشه';
}

export function render() {
  const items = getWishlist().map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean);
  return `
    <section class="wrap" style="padding-top:8rem;padding-bottom:6rem">
      <div class="c-hero-in" style="text-align:center;margin-bottom:3rem">
        <span class="eyebrow">Wishlist</span>
        <h1>علاقه‌مندی‌ها</h1>
      </div>
      ${items.length ? `
        <div class="p-grid">
          ${items.map((p) => `
            <div class="p-card reveal">
              <a href="/product/${p.slug}" data-link>
                <div class="p-media"><img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" /></div>
                <span class="p-name">${escapeHtml(p.name)}</span>
                <span class="p-meta"><span class="p-price">${money(p.price)} <small>تومان</small></span></span>
              </a>
              <div class="acc-wish-actions">
                <button type="button" data-add="${p.slug}">افزودن به سبد</button>
                <button type="button" data-remove="${p.slug}">حذف</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `<p class="p-empty">علاقه‌مندی‌ای ثبت نشده است. <a href="/bouquets" data-link>مشاهده محصولات</a></p>`}
    </section>`;
}

export function mount() {
  document.querySelector('.wrap')?.addEventListener('click', (e) => {
    const add = e.target.closest('button[data-add]');
    const remove = e.target.closest('button[data-remove]');
    if (add) {
      addToCart(add.dataset.add, 1);
      toast('به سبد خرید اضافه شد.');
      openCart();
    }
    if (remove) {
      removeFromWishlist(remove.dataset.remove);
      toast('حذف شد.');
      navigate('/wishlist');
    }
  });
}

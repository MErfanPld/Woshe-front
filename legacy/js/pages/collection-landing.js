/* =========================================================
   صفحات کالکشن‌های ساده (نمایشی)
   ========================================================= */
import { COLLECTIONS, PRODUCTS } from '../data.js';
import { productCard } from '../components/product-card.js';
import { escapeHtml } from '../components/ui.js';

function currentSlug() {
  return window.location.pathname.replace(/^\//, '').replace(/\/$/, '');
}

export function title() {
  const col = COLLECTIONS.find((c) => c.slug === currentSlug());
  return col ? `${col.fa} | استودیو گل وشه` : 'کالکشن | استودیو گل وشه';
}

function filterProducts(col) {
  if (!col?.filter) return PRODUCTS;
  const { collections = [], categories = [] } = col.filter;
  if (!collections.length && !categories.length) return PRODUCTS;
  const filtered = PRODUCTS.filter((p) => {
    if (collections.length && collections.some((c) => p.collections.includes(c))) return true;
    if (categories.length && categories.some((c) => p.collections.includes(c))) return true;
    return false;
  });
  return filtered.length ? filtered : PRODUCTS;
}

export function render() {
  const col = COLLECTIONS.find((c) => c.slug === currentSlug());
  if (!col) {
    return `<section class="notfound"><h1>این صفحه پیدا نشد</h1><a class="c-link" href="/" data-link>بازگشت</a></section>`;
  }
  const items = filterProducts(col);
  return `
    <section class="c-hero p-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">${escapeHtml(col.en)}</span>
        <h1 class="reveal in">${escapeHtml(col.fa)}</h1>
        <span class="c-hero-latin reveal in">${escapeHtml(col.en)}</span>
        <span class="c-rule reveal in"></span>
        <p class="c-lead reveal in">${escapeHtml(col.desc)}</p>
      </div>
    </section>
    <section class="wrap p-listing">
      <div class="p-toolbar">
        <span class="p-count">${new Intl.NumberFormat('fa-IR').format(items.length)} محصول</span>
      </div>
      ${items.length ? `<div class="p-grid">${items.map(productCard).join('')}</div>` : `<p class="p-empty">محصولی در این کالکشن موجود نیست.</p>`}
    </section>`;
}

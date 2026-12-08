/* =========================================================
   صفحه جستجو
   ========================================================= */
import { PRODUCTS, CATEGORIES } from '../data.js';
import { productCard } from '../components/product-card.js';
import { money, escapeHtml } from '../components/ui.js';

function query() {
  return new URLSearchParams(window.location.search).get('q') || '';
}

function normalize(text) {
  return String(text).toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/\u200c/g, ' ').trim();
}

export function title() {
  const q = query();
  return q ? `جستجو: ${q} | استودیو گل وشه` : 'جستجو | استودیو گل وشه';
}

export function render() {
  const q = query();
  const nq = normalize(q);
  const products = nq
    ? PRODUCTS.filter((p) => normalize(`${p.name} ${p.eyebrow} ${p.short} ${p.desc}`).includes(nq))
    : [];
  const categories = nq
    ? CATEGORIES.filter((c) => normalize(`${c.fa} ${c.en} ${c.desc}`).includes(nq))
    : [];
  return `
    <section class="wrap" style="padding-top:8rem;padding-bottom:6rem">
      <div class="c-hero-in" style="text-align:center;margin-bottom:3rem">
        <span class="eyebrow">Search</span>
        <h1>جستجو</h1>
        ${q ? `<p class="c-lead">نتایج برای «${escapeHtml(q)}»</p>` : `<p class="c-lead">عبارت جستجو را وارد کنید.</p>`}
      </div>
      <form action="/search" method="get" class="search-page-form" style="max-width:32rem;margin:0 auto 3rem">
        <input type="search" name="q" value="${escapeHtml(q)}" placeholder="جستجو در محصولات وشه…" style="width:100%;padding:.8rem 1rem;border:1px solid var(--line);background:transparent" />
      </form>
      ${categories.length ? `
        <div class="p-toolbar"><span class="p-count">${categories.length} دسته‌بندی</span></div>
        <div class="p-grid" style="margin-bottom:3rem">${categories.map((c) => `<a class="p-card reveal" href="${c.href}" data-link><div class="p-media"><img src="${c.image}" alt="${escapeHtml(c.fa)}" /></div><span class="p-name">${escapeHtml(c.fa)}</span></a>`).join('')}</div>
      ` : ''}
      ${q ? (products.length ? `<div class="p-grid">${products.map(productCard).join('')}</div>` : `<p class="p-empty">نتیجه‌ای پیدا نشد.</p>`) : ''}
    </section>`;
}

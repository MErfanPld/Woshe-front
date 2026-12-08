/* =========================================================
   کالکشن‌ها / دسته‌بندی‌ها
   ========================================================= */
import { CATEGORIES, OCCASIONS, PRODUCTS } from '../data.js';
import { productCard } from '../components/product-card.js';
import { escapeHtml } from '../components/ui.js';

export function title(params) {
  if (params?.slug) {
    const cat = CATEGORIES.find((c) => c.slug === params.slug);
    return cat ? `${cat.fa} | استودیو گل وشه` : 'کالکشن | استودیو گل وشه';
  }
  return 'کالکشن‌های وشه | دسته‌بندی محصولات';
}

function listPage() {
  const rows = CATEGORIES.map(
    (cat) => `
      <a class="cat-row reveal" href="${cat.href}" data-link>
        <div class="cr-media"><img src="${cat.image}" alt="${escapeHtml(cat.fa)}" loading="lazy" /></div>
        <div class="cr-body">
          <span class="eyebrow">${escapeHtml(cat.en)}</span>
          <h2>${escapeHtml(cat.fa)}</h2>
          <p>${escapeHtml(cat.desc)}</p>
        </div>
        <span class="cr-arrow" aria-hidden="true">←</span>
      </a>`
  ).join('');

  const occ = OCCASIONS.map(
    (o) => `
      <a class="cat-occ" href="${o.href}" data-link>
        <h3>${o.fa}</h3>
        <span>${escapeHtml(o.en)}</span>
      </a>`
  ).join('');

  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">The Woshe Collections</span>
        <h1 class="reveal in">کالکشن‌ها</h1>
        <span class="c-hero-latin reveal in">Collections</span>
        <span class="c-rule reveal in"></span>
        <p class="c-lead reveal in">
          مجموعه‌های وشه بر پایه انتخاب گل فصل، پالت رنگی و سبک طراحی شکل می‌گیرند. هر کالکشن برای
          مناسبت و حس متفاوتی طراحی شده است.
        </p>
      </div>
    </section>

    <section class="wrap cats-page">
      <div class="cat-list">${rows}</div>
    </section>

    <section class="wrap cat-occasions">
      <div class="section-head">
        <span class="eyebrow">For Every Moment</span>
        <h2>مناسبت‌ها</h2>
      </div>
      <div class="cat-occ-grid">${occ}</div>
    </section>`;
}

function categoryPage(cat) {
  const items = PRODUCTS.filter(
    (p) => p.collections.includes(cat.slug) || p.collections.includes('bouquets')
  ).slice(0, 8);

  const others = CATEGORIES.filter((c) => c.slug !== cat.slug).slice(0, 4);

  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">${escapeHtml(cat.en)}</span>
        <h1 class="reveal in">${escapeHtml(cat.fa)}</h1>
        <span class="c-hero-latin reveal in">${escapeHtml(cat.en)}</span>
        <span class="c-rule reveal in"></span>
        <p class="c-lead reveal in">${escapeHtml(cat.desc)}</p>
      </div>
    </section>

    <section class="wrap p-listing">
      <div class="p-toolbar">
        <span class="p-count">${new Intl.NumberFormat('fa-IR').format(items.length)} محصول</span>
        <div class="p-chips">
          <a class="p-chip is-active" href="/categories" data-link>همه کالکشن‌ها</a>
          ${others
            .map((c) => `<a class="p-chip" href="/categories/${c.slug}" data-link>${escapeHtml(c.fa)}</a>`)
            .join('')}
        </div>
      </div>
      ${
        items.length
          ? `<div class="p-grid">${items.map(productCard).join('')}</div>`
          : `<p class="p-empty">محصولی در این کالکشن ثبت نشده است.</p>`
      }
    </section>`;
}

export function render(params) {
  if (params?.slug) {
    const cat = CATEGORIES.find((c) => c.slug === params.slug);
    if (!cat) {
      return `
        <section class="notfound">
          <span class="eyebrow">Collections</span>
          <h1>این کالکشن پیدا نشد</h1>
          <p>فهرست کالکشن‌های وشه را ببینید.</p>
          <a class="c-link" href="/categories" data-link>همه کالکشن‌ها</a>
        </section>`;
    }
    return categoryPage(cat);
  }
  return listPage();
}

export function mount() {
  /* همه کارت‌ها لینک واقعی دارند */
}

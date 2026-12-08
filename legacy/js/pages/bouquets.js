/* =========================================================
   دسته گل‌ها
   ========================================================= */
import { BOUQUET_COLLECTIONS, PRODUCTS } from '../data.js';
import { collectionRow, productCard } from '../components/product-card.js';
import { escapeHtml } from '../components/ui.js';

export function title(params) {
  if (params?.slug) {
    const col = BOUQUET_COLLECTIONS.find((c) => c.slug === params.slug);
    return col ? `${col.fa} | دسته گل وشه` : 'دسته گل | استودیو گل وشه';
  }
  return 'استودیو گل وشه - دسته گل Woshe | سفارش آنلاین دسته گل طبیعی';
}

function collectionsPage() {
  return `
    <section class="c-hero p-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">The Woshe Collection</span>
        <h1 class="reveal in">دسته گل</h1>
        <span class="c-hero-latin reveal in">Bouquets</span>
        <span class="c-rule reveal in"></span>
        <p class="c-lead reveal in">
          هر دسته گل در Woshe با انتخاب گل‌های فصل، پالت رنگی و چیدمانی متناسب با سبک طراحی آماده
          می‌شود. ترکیب شاخه‌ها، متریال پوشش و جزئیات نهایی را بر اساس سبک طراحی و مناسبت انتخاب
          می‌کنیم تا ساختار طراحی در همه اجزا حفظ شود.
        </p>
      </div>
    </section>

    <div class="c-rows wrap">
      ${BOUQUET_COLLECTIONS.map(collectionRow).join('')}
    </div>`;
}

function collectionPage(col) {
  const items = PRODUCTS.filter((p) => p.collections.includes(col.slug));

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
        <div class="p-chips">
          <a class="p-chip" href="/bouquets" data-link>همه دسته گل‌ها</a>
          ${BOUQUET_COLLECTIONS.map(
            (c) =>
              `<a class="p-chip ${c.slug === col.slug ? 'is-active' : ''}" href="/bouquets/${c.slug}" data-link>${escapeHtml(c.fa)}</a>`
          ).join('')}
        </div>
      </div>
      ${
        items.length
          ? `<div class="p-grid">${items.map(productCard).join('')}</div>`
          : `<p class="p-empty">محصولی در این کالکشن موجود نیست.</p>`
      }
    </section>`;
}

export function render(params) {
  if (params?.slug) {
    const col = BOUQUET_COLLECTIONS.find((c) => c.slug === params.slug);
    if (!col) {
      return `
        <section class="notfound">
          <span class="eyebrow">Bouquets</span>
          <h1>این کالکشن پیدا نشد</h1>
          <p>کالکشن‌های دسته گل وشه را ببینید.</p>
          <a class="c-link" href="/bouquets" data-link>همه دسته گل‌ها</a>
        </section>`;
    }
    return collectionPage(col);
  }
  return collectionsPage();
}

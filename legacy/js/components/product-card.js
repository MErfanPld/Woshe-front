/* =========================================================
   کارت‌های محصول و اسلایدهای کروسل
   ========================================================= */
import { money, escapeHtml } from './ui.js';

export function productCard(product) {
  return `
    <a class="p-card reveal" href="/product/${product.slug}" data-link>
      <div class="p-media">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
      </div>
      <span class="p-name">${escapeHtml(product.name)}</span>
      <span class="p-meta">
        <span class="p-price">${money(product.price)} <small>تومان</small></span>
      </span>
    </a>`;
}

export function bsSlide(product) {
  return `
    <a class="bs-slide" href="/product/${product.slug}" data-link aria-label="${escapeHtml(product.name)}">
      <div class="bs-slide-media">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
      </div>
      <div class="bs-slide-info">
        <h3>${escapeHtml(product.name)}</h3>
        <span class="bs-sku">SKU ${product.sku}</span>
        <span class="bs-price" data-buy="${product.slug}" role="button" tabindex="0">
          <span class="p-val">${money(product.price)} <small>تومان</small></span>
          <span class="p-cta">ثبت انتخاب</span>
        </span>
      </div>
    </a>`;
}

export function bsExploreSlide() {
  return `
    <a class="bs-slide bs-explore" href="/bouquets" data-link>
      <div class="bs-slide-media">
        <span class="bs-ex-title">View all</span>
        <span class="bs-ex-sub">The Woshe Collection</span>
      </div>
    </a>`;
}

export function collectionRow(collection, index) {
  const alt = index % 2 === 1;
  return `
    <article class="c-row ${alt ? 'c-row--alt' : ''} reveal">
      <a class="c-media has-img" href="/bouquets/${collection.slug}" data-link aria-label="${escapeHtml(collection.fa)}">
        <div class="c-img" style="background-image:url('${collection.image}')"></div>
      </a>
      <div class="c-copy">
        <span class="eyebrow">${escapeHtml(collection.en)}</span>
        <h2><a href="/bouquets/${collection.slug}" data-link>${escapeHtml(collection.fa)}</a></h2>
        <span class="c-rule"></span>
        <p>${escapeHtml(collection.desc)}</p>
        <a class="c-link" href="/bouquets/${collection.slug}" data-link>مشاهده کالکشن</a>
      </div>
    </article>`;
}

export function branchCard(branch) {
  return `
    <a class="branch" href="/branches/${branch.slug}" data-link>
      <div class="frame" style="background-image:url('${branch.image}')"></div>
      <p>${escapeHtml(branch.name)}</p>
    </a>`;
}

export function instaCell(item) {
  return `
    <a class="cell" href="${item.href}" target="_blank" rel="noopener noreferrer" style="background-image:url('${item.image}')" aria-label="اینستاگرام وشه">
      <span class="ig">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5"/>
          <circle cx="12" cy="12" r="4.2"/>
          <circle cx="17.4" cy="6.6" r=".6"/>
        </svg>
        ${escapeHtml(item.label)}
      </span>
    </a>`;
}

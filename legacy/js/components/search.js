/* =========================================================
   جست‌وجوی محصولات (سمت کلاینت)
   ========================================================= */
import { PRODUCTS } from '../data.js';
import { money, escapeHtml, registerLayer, unregisterLayer } from './ui.js';

let searchEl = null;
let lastFocus = null;

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .trim();
}

function resultsHtml(query) {
  const q = normalize(query);
  if (!q) {
    return `<div class="search-empty">نام محصول یا کالکشن را جست‌وجو کنید…</div>`;
  }
  const matches = PRODUCTS.filter((p) =>
    normalize(`${p.name} ${p.eyebrow} ${p.short}`).includes(q)
  ).slice(0, 6);

  if (!matches.length) {
    return `<div class="search-empty">نتیجه‌ای پیدا نشد. نام دیگری را امتحان کنید.</div>`;
  }

  return matches
    .map(
      (p) => `
      <a class="search-row" href="/product/${p.slug}" data-link>
        <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
        <span>
          <span class="sr-name">${escapeHtml(p.name)}</span>
          <span class="sr-meta">${escapeHtml(p.eyebrow)}</span>
        </span>
        <span class="sr-price">${money(p.price)} تومان</span>
      </a>`
    )
    .join('');
}

export function openSearch() {
  if (searchEl) return;

  lastFocus = document.activeElement;
  searchEl = document.createElement('div');
  searchEl.className = 'overlay';
  searchEl.innerHTML = `
    <div class="overlay-scrim" data-close></div>
    <div class="search-panel" role="dialog" aria-modal="true" aria-label="جست‌وجو">
      <div class="search-top">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/></svg>
        <input class="search-input" type="search" placeholder="جست‌وجو در محصولات وشه…" autocomplete="off" aria-label="جست‌وجو" />
        <button type="button" class="search-close" data-close>بستن</button>
      </div>
      <div class="search-results" aria-live="polite">${resultsHtml('')}</div>
    </div>`;
  document.getElementById('overlay-root').appendChild(searchEl);
  registerLayer(searchEl);

  const input = searchEl.querySelector('.search-input');
  const results = searchEl.querySelector('.search-results');

  input.addEventListener('input', () => {
    results.innerHTML = resultsHtml(input.value);
  });

  searchEl.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) closeSearch();
    if (event.target.closest('[data-link]')) closeSearch();
  });

  input.focus();
}

export function closeSearch() {
  if (!searchEl) return;
  const el = searchEl;
  unregisterLayer(el);
  el.remove();
  searchEl = null;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

export function isSearchOpen() {
  return Boolean(searchEl);
}

/* =========================================================
   ژورنال
   ========================================================= */
import { JOURNAL } from '../data.js';
import { escapeHtml } from '../components/ui.js';

function slug() {
  return window.location.pathname.split('/').filter(Boolean).pop() || '';
}

export function title() {
  const s = slug();
  const item = JOURNAL.find((j) => j.slug === s);
  return item ? `${item.title} | استودیو گل وشه` : 'ژورنال | استودیو گل وشه';
}

export function render() {
  const s = slug();
  const item = JOURNAL.find((j) => j.slug === s && window.location.pathname.includes('/journal/'));
  if (item) {
    return `
      <section class="c-hero">
        <div class="wrap c-hero-in">
          <span class="eyebrow reveal in">Journal</span>
          <h1 class="reveal in">${escapeHtml(item.title)}</h1>
          <span class="c-rule reveal in"></span>
        </div>
      </section>
      <section class="wrap" style="padding-bottom:8rem">
        <img src="${item.image}" alt="${escapeHtml(item.title)}" style="width:100%;max-height:28rem;object-fit:cover;margin-bottom:2rem" />
        <p class="c-lead">${escapeHtml(item.body)}</p>
        <a class="c-link" href="/journal" data-link>بازگشت به ژورنال</a>
      </section>`;
  }
  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">Journal</span>
        <h1 class="reveal in">ژورنال وشه</h1>
        <span class="c-rule reveal in"></span>
      </div>
    </section>
    <section class="wrap" style="padding-bottom:8rem">
      <div class="p-grid">
        ${JOURNAL.map((j) => `
          <a class="p-card reveal" href="/journal/${j.slug}" data-link>
            <div class="p-media"><img src="${j.image}" alt="${escapeHtml(j.title)}" loading="lazy" /></div>
            <span class="p-name">${escapeHtml(j.title)}</span>
            <span class="p-meta"><span class="p-price" style="font-size:.78rem">${escapeHtml(j.excerpt)}</span></span>
          </a>
        `).join('')}
      </div>
    </section>`;
}

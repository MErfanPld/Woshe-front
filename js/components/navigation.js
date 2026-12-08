/* =========================================================
   منوی اصلی (دراور مگامنو)
   ========================================================= */
import { MENU, SITE } from '../data.js';
import { escapeHtml, registerLayer, unregisterLayer } from './ui.js';

let menuEl = null;
let lastFocus = null;

function subHtml(item, idx) {
  if (item.columns) {
    return item.columns
      .map(
        (col) => `
        <div>
          <span class="sub-head">${escapeHtml(col.head)}</span>
          <ul>${col.links
            .map((l) => `<li><a href="${l.href}" data-link>${escapeHtml(l.label)}</a></li>`)
            .join('')}</ul>
        </div>`
      )
      .join('');
  }
  return `<div><ul>${item.children
    .map((l) => `<li><a href="${l.href}" data-link>${escapeHtml(l.label)}</a></li>`)
    .join('')}</ul></div>`;
}

function itemHtml(item, idx) {
  const hasSub = Boolean(item.children?.length || item.columns?.length);
  const label = item.latin
    ? `<span class="dir-ltr">${escapeHtml(item.label)}</span>`
    : escapeHtml(item.label);

  if (!hasSub) {
    return `<li><a class="menu-row" href="${item.href}" data-link>${label}</a></li>`;
  }

  return `
    <li data-menu-item>
      <button type="button" class="menu-row" aria-expanded="false" aria-controls="menu-sub-${idx}">
        ${label}
        <span class="chev" aria-hidden="true"></span>
      </button>
      <div class="menu-sub" id="menu-sub-${idx}">${subHtml(item, idx)}</div>
    </li>`;
}

export function menuHtml() {
  return `
    <div class="overlay-scrim" data-close></div>
    <aside class="menu-panel" role="dialog" aria-modal="true" aria-label="منوی اصلی">
      <div class="menu-head">
        <span class="eyebrow">WOSHE MENU</span>
        <button type="button" class="menu-close" data-close aria-label="بستن منو">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <nav class="menu-body">
        <ul class="menu-list">${MENU.map(itemHtml).join('')}</ul>
      </nav>
      <div class="menu-foot">
        <a href="tel:+989126489915" dir="ltr">0912 648 9915</a>
        <a href="mailto:contact@woshe.co" dir="ltr">contact@woshe.co</a>
        <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>
      </div>
    </aside>`;
}

export function openMenu() {
  if (menuEl) return;

  lastFocus = document.activeElement;
  menuEl = document.createElement('div');
  menuEl.className = 'overlay';
  menuEl.innerHTML = menuHtml();
  document.getElementById('overlay-root').appendChild(menuEl);
  registerLayer(menuEl);

  menuEl.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) {
      closeMenu();
      return;
    }
    if (event.target.closest('[data-link]')) {
      closeMenu();
      return;
    }
    const row = event.target.closest('[data-menu-item] > .menu-row');
    if (!row) return;
    const li = row.parentElement;
    const isOpen = li.classList.toggle('is-open');
    row.setAttribute('aria-expanded', String(isOpen));
  });

  menuEl.querySelector('.menu-close').focus();
}

export function closeMenu() {
  if (!menuEl) return;
  const el = menuEl;
  unregisterLayer(el);
  el.remove();
  menuEl = null;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

export function isMenuOpen() {
  return Boolean(menuEl);
}

/* =========================================================
   ابزارهای مشترک رابط کاربری
   ========================================================= */

export const faNum = (value) => String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

export const money = (value) =>
  new Intl.NumberFormat('fa-IR').format(value).replace(/٬/g, ',');

export const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* ---------------- Icons ---------------- */
export const ICONS = {
  user: '<path d="M12 12.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z"/><path d="M4.8 20c.5-3.4 3.4-5.4 7.2-5.4s6.7 2 7.2 5.4"/>',
  bag: '<path d="M5.6 8h12.8l-1 12H6.6L5.6 8Z"/><path d="M9.2 8V6.4a2.8 2.8 0 0 1 5.6 0V8"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/>',
  phone: '<path d="M7.4 3.8 9.8 8l-1.9 1.7a13.4 13.4 0 0 0 6.4 6.4l1.7-1.9 4.2 2.4-1.3 3a1.6 1.6 0 0 1-1.6 1A17.9 17.9 0 0 1 3.4 6.7a1.6 1.6 0 0 1 1-1.6l3-1.3Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  arrow: '<path d="M14 6l-6 6 6 6"/>',
  eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:
    '<path d="M4 4l16 16"/><path d="M9.6 5.9A9.9 9.9 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a17.3 17.3 0 0 1-3.4 4"/><path d="M6.4 8A17 17 0 0 0 2.5 12S6 18.2 12 18.2c1 0 1.9-.1 2.8-.4"/><path d="M9.9 10.1a3 3 0 0 0 4.1 4.2"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".7"/>',
  heart: '<path d="M12 21s-7-4.3-9.5-8.4C.8 9.2 2.6 5.5 6 5.5c2 0 3.5 1.2 4 2.6.5-1.4 2-2.6 4-2.6 3.4 0 5.2 3.7 3.5 7.1C19 16.7 12 21 12 21z"/>',
  cake: '<path d="M12 2l2 5-2 2-2-2 2-5zM6 22V11h12v11"/>',
  candle: '<path d="M12 2v14M6 22h12M9 22c0-4 3-4 3-8M15 22c0-4-3-4-3-8"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M12 12v9M9 18h6"/>'
};

export const icon = (name, extra = '') =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${ICONS[name] || ''}</svg>`;

/* ---------------- Toast ---------------- */
export function toast(message, duration = 3200) {
  const host = document.getElementById('toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 400);
  }, duration);
}

/* ---------------- Reveal on scroll ---------------- */
let revealObserver;

export function observeReveals(root = document) {
  const targets = root.querySelectorAll('.reveal:not(.in)');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
  }

  targets.forEach((el) => revealObserver.observe(el));
}

/* ---------------- Overlay management ---------------- */
const openLayers = [];

export function lockScroll() {
  document.body.classList.add('is-locked');
}

export function unlockScroll() {
  if (!openLayers.length) document.body.classList.remove('is-locked');
}

export function registerLayer(el) {
  openLayers.push(el);
  lockScroll();
}

export function unregisterLayer(el) {
  const i = openLayers.indexOf(el);
  if (i > -1) openLayers.splice(i, 1);
  unlockScroll();
}

export function hasOpenLayer() {
  return openLayers.length > 0;
}

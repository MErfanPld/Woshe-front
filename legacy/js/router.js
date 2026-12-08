/* =========================================================
   مسیریابی سمت کلاینت با History API
   ========================================================= */
import * as home from './pages/home.js';
import * as branches from './pages/branches.js';
import * as categories from './pages/categories.js';
import * as bouquets from './pages/bouquets.js';
import * as product from './pages/product.js';
import * as login from './pages/login.js';
import * as register from './pages/register.js';
import * as cart from './pages/cart.js';
import * as checkout from './pages/checkout.js';
import * as search from './pages/search.js';
import * as wishlist from './pages/wishlist.js';
import * as about from './pages/about.js';
import * as contact from './pages/contact.js';
import * as journal from './pages/journal.js';
import * as collectionLanding from './pages/collection-landing.js';
import * as account from './pages/account.js';
import * as notFound from './pages/notfound.js';
import { isAuthenticated } from './services/auth.js';

const ROUTES = [
  { pattern: /^\/$/, page: home, theme: 'dark' },
  { pattern: /^\/branches$/, page: branches, theme: 'light' },
  { pattern: /^\/branches\/([^/]+)$/, page: branches, theme: 'light', keys: ['slug'], detail: true },
  { pattern: /^\/categories$/, page: categories, theme: 'light' },
  { pattern: /^\/categories\/([^/]+)$/, page: categories, theme: 'light', keys: ['slug'] },
  { pattern: /^\/bouquets$/, page: bouquets, theme: 'light' },
  { pattern: /^\/bouquets\/([^/]+)$/, page: bouquets, theme: 'light', keys: ['slug'], collection: true },
  { pattern: /^\/(?:bouquets\/[^/]+\/product|product)\/([^/]+)$/, page: product, theme: 'light', keys: ['slug'] },
  { pattern: /^\/login$/, page: login, theme: 'light' },
  { pattern: /^\/register$/, page: register, theme: 'light' },
  { pattern: /^\/cart$/, page: cart, theme: 'light' },
  { pattern: /^\/checkout$/, page: checkout, theme: 'light' },
  { pattern: /^\/search$/, page: search, theme: 'light' },
  { pattern: /^\/wishlist$/, page: wishlist, theme: 'light' },
  { pattern: /^\/about$/, page: about, theme: 'light' },
  { pattern: /^\/contact$/, page: contact, theme: 'light' },
  { pattern: /^\/journal$/, page: journal, theme: 'light' },
  { pattern: /^\/journal\/([^/]+)$/, page: journal, theme: 'light', keys: ['slug'] },
  { pattern: /^\/account$/, page: account, theme: 'light' },
  { pattern: /^\/account\/orders$/, page: account, theme: 'light' },
  { pattern: /^\/account\/orders\/([^/]+)$/, page: account, theme: 'light', keys: ['slug'] },
  { pattern: /^\/account\/profile$/, page: account, theme: 'light' },
  { pattern: /^\/account\/addresses$/, page: account, theme: 'light' },
  { pattern: /^\/account\/wishlist$/, page: account, theme: 'light' },
  { pattern: /^\/account\/settings$/, page: account, theme: 'light' },
  { pattern: /^\/(flower-box|birthday|wedding|ceremonies|propose|baby-shower|pots|royal|condolences|pastries|today)$/, page: collectionLanding, theme: 'light' }
];

let currentPage = null;
let renderToken = 0;

function resolve(pathname) {
  for (const route of ROUTES) {
    const match = pathname.match(route.pattern);
    if (match) {
      const params = {};
      (route.keys || []).forEach((key, i) => {
        params[key] = decodeURIComponent(match[i + 1]);
      });
      return { route, params };
    }
  }
  return { route: { page: notFound, theme: 'light' }, params: {} };
}

export function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function setTheme(theme) {
  document.body.classList.remove('theme-dark', 'theme-light');
  document.body.classList.add(`theme-${theme}`);
}

export async function renderRoute({ scroll = true } = {}) {
  const pathname = currentPath();
  if (pathname.startsWith('/account') && !isAuthenticated()) {
    window.history.replaceState({}, '', '/login');
    return renderRoute({ scroll });
  }
  const { route, params } = resolve(pathname);
  const token = ++renderToken;

  if (currentPage?.unmount) {
    try {
      currentPage.unmount();
    } catch {
      /* نادیده گرفتن خطای unmount */
    }
  }

  setTheme(route.theme);
  if (route.page?.pageName) document.body.dataset.page = route.page.pageName;
  else delete document.body.dataset.page;
  const app = document.getElementById('app');
  const html = route.page.render ? route.page.render(params) : '';

  app.innerHTML = `<div class="page">${html}</div>`;

  document.title = (route.page.title && route.page.title(params)) || 'استودیو گل وشه - Woshe';

  currentPage = route.page;

  if (scroll !== false) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // اجرای منطق صفحه پس از درج در DOM
  if (route.page.mount) {
    await route.page.mount(params, token);
  }

  if (token !== renderToken) return;

  const { observeReveals } = await import('./components/ui.js');
  observeReveals(app);
}

export function navigate(url, { replace = false, scroll = true } = {}) {
  const target = new URL(url, window.location.origin);
  if (target.origin !== window.location.origin) {
    window.location.href = target.href;
    return;
  }
  const path = target.pathname + target.search + target.hash;

  if (replace) window.history.replaceState({}, '', path);
  else window.history.pushState({}, '', path);

  renderRoute({ scroll });
}

export function initRouter() {
  // کلیک روی لینک‌های داخلی
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-link]');
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;

    const url = new URL(link.href, window.location.origin);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === currentPath() && !url.hash) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  });

  window.addEventListener('popstate', () => renderRoute({ scroll: false }));

  renderRoute();
}

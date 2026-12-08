/* =========================================================
   پنل کاربری (نمایشی)
   ========================================================= */
import { getUser, isAuthenticated, logout, getProfile, updateProfile } from '../services/auth.js';
import { getOrders, getOrder, ORDER_STATUSES } from '../services/orders.js';
import { getAddresses, saveAddress, deleteAddress, setDefaultAddress } from '../services/addresses.js';
import { getWishlist, removeFromWishlist } from '../services/wishlist.js';
import { PRODUCTS } from '../data.js';
import { money, escapeHtml, toast, icon } from '../components/ui.js';
import { addToCart, openCart } from '../components/cart.js';
import { navigate } from '../router.js';

export const pageName = 'account';

function guard() {
  if (!isAuthenticated()) {
    navigate('/login', { replace: true });
    return false;
  }
  return true;
}

function layout(titleText, body) {
  const user = getUser();
  const profile = getProfile();
  const name = (profile.firstName || user?.name || 'کاربر').trim();
  const links = [
    { href: '/account', label: 'داشبورد' },
    { href: '/account/orders', label: 'سفارش‌های من' },
    { href: '/account/profile', label: 'اطلاعات شخصی' },
    { href: '/account/addresses', label: 'آدرس‌های من' },
    { href: '/account/wishlist', label: 'علاقه‌مندی‌ها' },
    { href: '/account/settings', label: 'تنظیمات حساب' }
  ];
  const current = window.location.pathname;
  return `
    <section class="acc-wrap">
      <div class="acc-container">
        <aside class="acc-sidebar">
          <div class="acc-user">
            <div class="acc-avatar">${escapeHtml((name[0] || 'و').toUpperCase())}</div>
            <div>
              <b>${escapeHtml(name || 'کاربر وشه')}</b>
              <span>${escapeHtml(user?.mobile || '')}</span>
            </div>
          </div>
          <nav class="acc-nav">
            ${links
              .map(
                (l) => `<a href="${l.href}" data-link class="${current === l.href ? 'is-active' : ''}">${escapeHtml(l.label)}</a>`
              )
              .join('')}
          </nav>
        </aside>
        <main class="acc-main">
          <div class="acc-head">
            <span class="eyebrow">My Account</span>
            <h1>${escapeHtml(titleText)}</h1>
          </div>
          ${body}
        </main>
      </div>
    </section>`;
}

function dashboard() {
  const orders = getOrders();
  const recent = orders.slice(0, 3);
  const processing = orders.filter((o) => ['registered', 'reviewing', 'preparing', 'shipped'].includes(o.status)).length;
  const totalSpent = orders.reduce((s, o) => s + (o.total || 0), 0);
  const body = `
    <div class="acc-cards">
      <div class="acc-card"><span>تعداد سفارش‌ها</span><b>${orders.length}</b></div>
      <div class="acc-card"><span>در حال پردازش</span><b>${processing}</b></div>
      <div class="acc-card"><span>مجموع خرید</span><b>${money(totalSpent)} تومان</b></div>
    </div>
    <div class="acc-section">
      <h2>سفارش‌های اخیر</h2>
      ${
        recent.length
          ? `<div class="acc-list">${recent
              .map(
                (o) => `
              <a class="acc-order-row" href="/account/orders/${o.id}" data-link>
                <span>${escapeHtml(o.id)}</span>
                <span>${new Date(o.createdAt).toLocaleDateString('fa-IR')}</span>
                <span>${money(o.total)} تومان</span>
                <span class="acc-status acc-status--${o.status}">${statusLabel(o.status)}</span>
              </a>`
              )
              .join('')}</div>`
          : `<p class="acc-empty">هنوز سفارشی ثبت نشده است.</p>`
      }
      <a class="acc-link" href="/account/orders" data-link>مشاهده همه سفارش‌ها</a>
    </div>
    <div class="acc-section">
      <h2>دسترسی سریع</h2>
      <div class="acc-quick">
        <a href="/account/addresses" data-link>مدیریت آدرس‌ها</a>
        <a href="/account/profile" data-link>ویرایش اطلاعات شخصی</a>
        <a href="/account/wishlist" data-link>علاقه‌مندی‌ها</a>
      </div>
    </div>`;
  return layout('داشبورد', body);
}

function statusLabel(key) {
  return ORDER_STATUSES.find((s) => s.key === key)?.label || key;
}

function ordersList() {
  const params = new URLSearchParams(window.location.search);
  const filter = params.get('status') || 'all';
  let orders = getOrders();
  if (filter !== 'all') orders = orders.filter((o) => o.status === filter);
  const body = `
    <div class="acc-filters">
      <a href="/account/orders" data-link class="${filter === 'all' ? 'is-active' : ''}">همه</a>
      ${ORDER_STATUSES.map(
        (s) => `<a href="/account/orders?status=${s.key}" data-link class="${filter === s.key ? 'is-active' : ''}">${s.label}</a>`
      ).join('')}
    </div>
    ${
      orders.length
        ? `<div class="acc-list">${orders
            .map(
              (o) => `
            <a class="acc-order-row" href="/account/orders/${o.id}" data-link>
              <span>${escapeHtml(o.id)}</span>
              <span>${new Date(o.createdAt).toLocaleDateString('fa-IR')}</span>
              <span>${o.items?.length || 0} محصول</span>
              <span>${money(o.total)} تومان</span>
              <span class="acc-status acc-status--${o.status}">${statusLabel(o.status)}</span>
            </a>`
            )
            .join('')}</div>`
        : `<p class="acc-empty">سفارشی با این فیلتر پیدا نشد.</p>`
    }`;
  return layout('سفارش‌های من', body);
}

function orderDetail(id) {
  const order = getOrder(id);
  if (!order) {
    return layout('سفارش', `<p class="acc-empty">این سفارش پیدا نشد.</p><a class="acc-link" href="/account/orders" data-link>بازگشت</a>`);
  }
  const body = `
    <div class="acc-order-detail">
      <div class="acc-order-meta">
        <div><span>شماره سفارش</span><b>${escapeHtml(order.id)}</b></div>
        <div><span>تاریخ ثبت</span><b>${new Date(order.createdAt).toLocaleString('fa-IR')}</b></div>
        <div><span>وضعیت</span><b class="acc-status acc-status--${order.status}">${statusLabel(order.status)}</b></div>
        <div><span>مبلغ کل</span><b>${money(order.total)} تومان</b></div>
      </div>
      <h2>محصولات</h2>
      <div class="acc-list">
        ${(order.items || [])
          .map(
            (it) => `
          <div class="acc-order-row">
            <img src="${it.image}" alt="${escapeHtml(it.name)}" />
            <span>${escapeHtml(it.name)} ${it.option ? `(${escapeHtml(it.option)})` : ''}</span>
            <span>${it.qty} × ${money(it.price)}</span>
            <span>${money(it.qty * it.price)} تومان</span>
          </div>`
          )
          .join('')}
      </div>
      <h2>اطلاعات تحویل</h2>
      <div class="acc-order-meta">
        <div><span>گیرنده</span><b>${escapeHtml(order.shipping?.recipient || '-')}</b></div>
        <div><span>موبایل</span><b>${escapeHtml(order.shipping?.mobile || '-')}</b></div>
        <div><span>آدرس</span><b>${escapeHtml(order.shipping?.address || '-')}</b></div>
        <div><span>تاریخ تحویل</span><b>${escapeHtml(order.shipping?.date || '-')}</b></div>
      </div>
      <a class="acc-link" href="/account/orders" data-link>بازگشت به سفارش‌ها</a>
    </div>`;
  return layout('جزئیات سفارش', body);
}

function profile() {
  const p = getProfile();
  const body = `
    <form id="profile-form" class="acc-form" novalidate>
      <div class="field"><label>نام</label><input name="firstName" value="${escapeHtml(p.firstName)}" /></div>
      <div class="field"><label>نام خانوادگی</label><input name="lastName" value="${escapeHtml(p.lastName)}" /></div>
      <div class="field field-ltr"><label>شماره موبایل</label><input name="mobile" value="${escapeHtml(p.mobile)}" /></div>
      <div class="field field-ltr"><label>ایمیل</label><input name="email" type="email" value="${escapeHtml(p.email)}" /></div>
      <div class="field"><label>تاریخ تولد</label><input name="birthDate" type="date" value="${escapeHtml(p.birthDate)}" /></div>
      <button type="submit" class="form-btn">ذخیره تغییرات</button>
      <div class="form-msg" id="profile-msg"></div>
    </form>`;
  return layout('اطلاعات شخصی', body);
}

function addresses() {
  const list = getAddresses();
  const body = `
    <div class="acc-section">
      <button type="button" class="form-btn" id="addr-add-btn" style="max-width:16rem">افزودن آدرس جدید</button>
    </div>
    <div id="addr-form-wrap"></div>
    <div class="acc-list" id="addr-list">
      ${list.length ? list.map(addressCard).join('') : '<p class="acc-empty">آدرسی ثبت نشده است.</p>'}
    </div>`;
  return layout('آدرس‌های من', body);
}

function addressCard(a) {
  return `
    <div class="acc-addr" data-id="${a.id}">
      <div>
        <b>${escapeHtml(a.title || 'آدرس')}</b>
        ${a.isDefault ? '<span class="acc-badge">پیش‌فرض</span>' : ''}
        <p>${escapeHtml(a.recipient || '')} — ${escapeHtml(a.mobile || '')}</p>
        <p>${escapeHtml(a.province || '')}، ${escapeHtml(a.city || '')}، ${escapeHtml(a.address || '')}، پلاک ${escapeHtml(a.plate || '')}، واحد ${escapeHtml(a.unit || '')}</p>
        <p>کد پستی: ${escapeHtml(a.postal || '')}</p>
      </div>
      <div class="acc-addr-actions">
        <button type="button" data-act="edit" data-id="${a.id}">ویرایش</button>
        <button type="button" data-act="default" data-id="${a.id}">پیش‌فرض</button>
        <button type="button" data-act="delete" data-id="${a.id}">حذف</button>
      </div>
    </div>`;
}

function wishlist() {
  const slugs = getWishlist();
  const items = slugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean);
  const body = `
    ${
      items.length
        ? `<div class="p-grid">${items
            .map(
              (p) => `
          <div class="p-card reveal">
            <a href="/product/${p.slug}" data-link>
              <div class="p-media"><img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" /></div>
              <span class="p-name">${escapeHtml(p.name)}</span>
              <span class="p-meta"><span class="p-price">${money(p.price)} <small>تومان</small></span></span>
            </a>
            <div class="acc-wish-actions">
              <button type="button" data-add="${p.slug}">افزودن به سبد</button>
              <button type="button" data-remove="${p.slug}">حذف</button>
            </div>
          </div>`
            )
            .join('')}</div>`
        : `<p class="acc-empty">علاقه‌مندی‌ای ثبت نشده است.</p>`
    }`;
  return layout('علاقه‌مندی‌ها', body);
}

function settings() {
  const body = `
    <div class="acc-section">
      <h2>تغییر رمز عبور (نمایشی)</h2>
      <form id="settings-form" class="acc-form">
        <div class="field"><label>رمز عبور فعلی</label><input type="password" name="current" /></div>
        <div class="field"><label>رمز عبور جدید</label><input type="password" name="next" /></div>
        <div class="field"><label>تکرار رمز عبور جدید</label><input type="password" name="confirm" /></div>
        <button type="submit" class="form-btn" style="max-width:16rem">ذخیره</button>
        <div class="form-msg" id="settings-msg"></div>
      </form>
    </div>
    <div class="acc-section">
      <h2>خروج از حساب</h2>
      <p>با خروج، وضعیت ورود محلی پاک می‌شود و سبد خرید حفظ خواهد شد.</p>
      <button type="button" class="form-btn" id="logout-btn" style="max-width:16rem;background:transparent;color:var(--ink);border:1px solid var(--ink)">خروج</button>
    </div>`;
  return layout('تنظیمات حساب', body);
}

export function render(params) {
  if (!guard()) return '';
  const path = window.location.pathname;
  if (path === '/account/orders' && params?.slug) return orderDetail(params.slug);
  if (path.startsWith('/account/orders/')) return orderDetail(params?.slug || path.split('/').pop());
  if (path === '/account/orders') return ordersList();
  if (path === '/account/profile') return profile();
  if (path === '/account/addresses') return addresses();
  if (path === '/account/wishlist') return wishlist();
  if (path === '/account/settings') return settings();
  return dashboard();
}

export function title() {
  return 'پنل کاربری | استودیو گل وشه';
}

export function mount(params) {
  if (!isAuthenticated()) return;

  const path = window.location.pathname;

  // profile
  if (path === '/account/profile') {
    const form = document.getElementById('profile-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        updateProfile({
          firstName: data.firstName,
          lastName: data.lastName,
          mobile: data.mobile,
          email: data.email,
          birthDate: data.birthDate
        });
        const msg = document.getElementById('profile-msg');
        if (msg) {
          msg.className = 'form-msg is-success';
          msg.textContent = 'اطلاعات با موفقیت ذخیره شد.';
        }
        toast('اطلاعات ذخیره شد.');
      });
    }
  }

  // addresses
  if (path === '/account/addresses') {
    const wrap = document.getElementById('addr-form-wrap');
    const renderForm = (addr = null) => {
      wrap.innerHTML = `
        <form id="addr-form" class="acc-form" style="margin-bottom:2rem">
          <input type="hidden" name="id" value="${addr?.id || ''}" />
          <div class="field"><label>عنوان آدرس</label><input name="title" value="${escapeHtml(addr?.title || '')}" placeholder="خانه / محل کار" /></div>
          <div class="field"><label>نام گیرنده</label><input name="recipient" value="${escapeHtml(addr?.recipient || '')}" /></div>
          <div class="field field-ltr"><label>شماره موبایل</label><input name="mobile" value="${escapeHtml(addr?.mobile || '')}" /></div>
          <div class="field"><label>استان</label><input name="province" value="${escapeHtml(addr?.province || '')}" /></div>
          <div class="field"><label>شهر</label><input name="city" value="${escapeHtml(addr?.city || '')}" /></div>
          <div class="field"><label>آدرس کامل</label><input name="address" value="${escapeHtml(addr?.address || '')}" /></div>
          <div class="field"><label>پلاک</label><input name="plate" value="${escapeHtml(addr?.plate || '')}" /></div>
          <div class="field"><label>واحد</label><input name="unit" value="${escapeHtml(addr?.unit || '')}" /></div>
          <div class="field"><label>کد پستی</label><input name="postal" value="${escapeHtml(addr?.postal || '')}" /></div>
          <button type="submit" class="form-btn" style="max-width:16rem">${addr ? 'ذخیره تغییرات' : 'افزودن آدرس'}</button>
        </form>`;
      const form = document.getElementById('addr-form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        saveAddress(data);
        toast('آدرس ذخیره شد.');
        navigate('/account/addresses');
      });
    };
    document.getElementById('addr-add-btn')?.addEventListener('click', () => renderForm());
    document.getElementById('addr-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const id = btn.dataset.id;
      const act = btn.dataset.act;
      if (act === 'delete') {
        deleteAddress(id);
        toast('آدرس حذف شد.');
        navigate('/account/addresses');
      } else if (act === 'default') {
        setDefaultAddress(id);
        toast('آدرس پیش‌فرض شد.');
        navigate('/account/addresses');
      } else if (act === 'edit') {
        const addr = getAddresses().find((a) => a.id === id);
        renderForm(addr);
      }
    });
  }

  // wishlist
  if (path === '/account/wishlist') {
    document.querySelector('.acc-main')?.addEventListener('click', (e) => {
      const add = e.target.closest('button[data-add]');
      const remove = e.target.closest('button[data-remove]');
      if (add) {
        addToCart(add.dataset.add, 1);
        toast('به سبد خرید اضافه شد.');
        openCart();
      }
      if (remove) {
        removeFromWishlist(remove.dataset.remove);
        toast('از علاقه‌مندی‌ها حذف شد.');
        navigate('/account/wishlist');
      }
    });
  }

  // settings
  if (path === '/account/settings') {
    document.getElementById('settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('settings-msg');
      if (msg) {
        msg.className = 'form-msg is-success';
        msg.textContent = 'رمز عبور (نمایشی) به‌روزرسانی شد.';
      }
      toast('تنظیمات ذخیره شد.');
    });
    document.getElementById('logout-btn')?.addEventListener('click', () => {
      logout();
      toast('از حساب خارج شدید.');
      navigate('/');
    });
  }
}

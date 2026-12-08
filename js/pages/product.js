/* =========================================================
   صفحه محصول
   ========================================================= */
import { PRODUCTS } from '../data.js';
import { productCard } from '../components/product-card.js';
import { escapeHtml, money, toast, faNum } from '../components/ui.js';
import { addToCart, openCart } from '../components/cart.js';

export function title(params) {
  const product = PRODUCTS.find((p) => p.slug === params?.slug);
  return product ? `${product.name} | استودیو گل وشه` : 'محصول پیدا نشد | وشه';
}

function detail(product) {
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 5);

  return `
    <nav class="wrap sp-crumb" aria-label="مسیر صفحه">
      <a href="/" data-link>وشه</a><span>/</span>
      <a href="/bouquets" data-link>دسته گل</a><span>/</span>
      <span>${escapeHtml(product.name)}</span>
    </nav>

    <section class="wrap sp-main">
      <div class="sp-gallery">
        <div class="sp-thumbs">
          <div class="sp-thumb active" style="background-image:url('${product.image}')" role="img" aria-label="تصویر محصول"></div>
        </div>
        <div class="sp-stage">
          <img id="sp-zoom" src="${product.large}" alt="${escapeHtml(product.name)}" width="1000" height="1500" />
        </div>
      </div>

      <aside class="sp-info">
        <span class="eyebrow">${escapeHtml(product.eyebrow)}</span>
        <h1 class="sp-name">${escapeHtml(product.name)}</h1>
        <span class="sp-sku">SKU ${product.sku}</span>

        <span class="sp-price">
          <span class="sp-amount">${money(product.price)} <small>تومان</small></span>
        </span>

        <span class="sp-rule"></span>

        <p class="sp-desc">${escapeHtml(product.desc)}</p>

        <div class="sp-opt">
          <div class="sp-opt-head"><span>اندازه</span><b id="sp-opt-label">${product.options[0]}</b></div>
          <div class="sp-chips" id="sp-options">
            ${product.options
              .map(
                (opt, i) =>
                  `<button type="button" class="sp-chip ${i === 0 ? 'active' : ''}" data-option="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
              )
              .join('')}
          </div>
        </div>

        <label class="sp-note">
          <span class="sp-note-head">
            <span>یادداشت سفارش</span>
            <i class="sp-count"><span id="sp-note-count">۰</span> / ۳۰۰</i>
          </span>
          <textarea id="sp-note" maxlength="300" placeholder="متن کارت، نام گیرنده یا هر نکته‌ای برای این سفارش"></textarea>
        </label>

        <div class="sp-actions">
          <button type="button" class="sp-btn sp-btn--buy" id="sp-buy">افزودن به سبد خرید</button>
          <a class="sp-btn sp-btn--pp" href="https://api.whatsapp.com/send?phone=+989126267337" target="_blank" rel="noopener">
            سفارش بین‌المللی با <span class="pp-word"><b>Pay</b>Pal</span>
          </a>
        </div>

        <div class="sp-acc">
          <details open>
            <summary>توضیحات محصول <span class="sp-plus" aria-hidden="true"></span></summary>
            <p>${escapeHtml(product.short)} انتخاب گل‌ها بر اساس فصل، میزان بازشدگی و هماهنگی رنگ انجام می‌شود. برای سفارش‌های اختصاصی، پالت رنگی و ابعاد با کارشناسان وشه هماهنگ می‌شود.</p>
          </details>
          <details>
            <summary>نگهداری و طراوت <span class="sp-plus" aria-hidden="true"></span></summary>
            <ul class="sp-care">
              <li>آب گلدان را روزانه تعویض کنید.</li>
              <li>گل را از تابش مستقیم آفتاب و باد کولر دور نگه دارید.</li>
              <li>برش ساقه با زاویه، جذب آب را بهتر می‌کند.</li>
            </ul>
          </details>
          <details>
            <summary>ارسال و تحویل <span class="sp-plus" aria-hidden="true"></span></summary>
            <p>ارسال در تهران توسط ناوگان اختصاصی وشه انجام می‌شود. بازه زمانی تحویل بر اساس منطقه و نوع محصول هماهنگ می‌گردد.</p>
          </details>
          <details>
            <summary>تماس با استودیو <span class="sp-plus" aria-hidden="true"></span></summary>
            <dl class="sp-contact">
              <dt>اپراتور فروش ۱</dt><dd><a href="tel:09126489915" dir="ltr">09126489915</a></dd>
              <dt>اپراتور فروش ۲</dt><dd><a href="tel:09338630599" dir="ltr">09338630599</a></dd>
              <dt>ایمیل</dt><dd><a href="mailto:contact@woshe.co" dir="ltr">contact@woshe.co</a></dd>
            </dl>
          </details>
        </div>
      </aside>
    </section>

    <section class="wrap sp-related">
      <div class="sp-sec-head">
        <span class="eyebrow">You may also like</span>
        <h2>محصولات مرتبط</h2>
      </div>
      <div class="p-grid">${related.map(productCard).join('')}</div>
    </section>

    <div class="sp-lb" id="sp-lightbox" role="dialog" aria-modal="true" aria-label="نمایش تصویر">
      <button type="button" id="sp-lb-close" aria-label="بستن">✕</button>
      <img class="sp-lb-img" src="${product.large}" alt="${escapeHtml(product.name)}" />
    </div>`;
}

export function render(params) {
  const product = PRODUCTS.find((p) => p.slug === params?.slug);
  if (!product) {
    return `
      <section class="notfound">
        <span class="eyebrow">Product</span>
        <h1>این محصول پیدا نشد</h1>
        <p>ممکن است محصول از کالکشن حذف شده باشد. سایر دسته گل‌ها را ببینید.</p>
        <a class="c-link" href="/bouquets" data-link>همه دسته گل‌ها</a>
      </section>`;
  }
  return detail(product);
}

export function mount(params) {
  const product = PRODUCTS.find((p) => p.slug === params?.slug);
  if (!product) return;

  let selectedOption = product.options[0];

  /* ---------- انتخاب اندازه ---------- */
  const label = document.getElementById('sp-opt-label');
  document.querySelectorAll('#sp-options .sp-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#sp-options .sp-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedOption = chip.dataset.option;
      if (label) label.textContent = selectedOption;
    });
  });

  /* ---------- شمارنده یادداشت ---------- */
  const note = document.getElementById('sp-note');
  const noteCount = document.getElementById('sp-note-count');
  if (note && noteCount) {
    note.addEventListener('input', () => {
      noteCount.textContent = faNum(note.value.length);
    });
  }

  /* ---------- افزودن به سبد ---------- */
  const buy = document.getElementById('sp-buy');
  if (buy) {
    buy.addEventListener('click', () => {
      addToCart(product.slug, 1, selectedOption);
      toast('محصول به سبد خرید اضافه شد.');
      openCart();
    });
  }

  /* ---------- لایت‌باکس تصویر ---------- */
  const zoom = document.getElementById('sp-zoom');
  const lightbox = document.getElementById('sp-lightbox');
  const close = document.getElementById('sp-lb-close');

  const openLb = () => {
    if (!lightbox) return;
    lightbox.classList.add('is-open');
    document.body.classList.add('is-locked');
  };
  const closeLb = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  if (zoom) zoom.addEventListener('click', openLb);
  if (close) close.addEventListener('click', closeLb);
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLb();
    });
  }

  const onKey = (event) => {
    if (event.key === 'Escape') closeLb();
  };
  document.addEventListener('keydown', onKey);
}

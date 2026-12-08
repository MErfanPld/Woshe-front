/* =========================================================
   صفحه اصلی
   ========================================================= */
import { BENTO, INSTA, OCCASIONS, PRODUCTS, BRANCHES, SITE } from '../data.js';
import { bsSlide, bsExploreSlide, branchCard, instaCell } from '../components/product-card.js';
import { escapeHtml, icon, toast } from '../components/ui.js';
import { addToCart, openCart } from '../components/cart.js';

export function title() {
  return 'استودیو گل وشه - Woshe | سفارش آنلاین گل در تهران';
}

function hero() {
  return `
    <section class="hero" aria-label="استودیو گل وشه">
      <div class="hero-media">
        <video class="hero-video" muted playsinline loop autoplay preload="auto" aria-hidden="true"></video>
      </div>
      <a class="hero-scroll" href="#collections" aria-label="ادامه">
        <span>Scroll</span>
        <i></i>
      </a>
    </section>`;
}

function paypalStrip() {
  return `
    <section class="paypal wrap" aria-label="خرید بین‌المللی">
      <hr class="hairline" />
      <p>برای خرید بین‌المللی از طریق <span class="pp-mark" dir="ltr"><strong>Pay</strong>Pal</span>، با شماره زیر در ارتباط باشید</p>
      <p><a class="number" href="https://api.whatsapp.com/send?phone=+989126267337">09126267337</a></p>
      <hr class="hairline" />
    </section>`;
}

function collections() {
  const tiles = BENTO.map(
    (tile) => `
      <a href="${tile.href}" class="tile ${tile.key}" data-link aria-label="${escapeHtml(tile.label)}"
         style="--tile-d:url('${tile.desktop}');--tile-m:url('${tile.mobile}')">
        <div class="tile-bg"></div>
      </a>`
  ).join('');

  return `
    <section id="collections" class="cats wrap">
      <div class="cat-head">
        <span class="eyebrow">Collections</span>
      </div>
      <div class="bento">${tiles}</div>
    </section>`;
}

function autumn() {
  return `
    <section id="autumn" class="editorial">
      <div class="wrap">
        <div class="panel" role="img" aria-label="Woshe Autumn Collection"></div>
        <div class="copy reveal">
          <span class="eyebrow">Autumn Collection</span>
          <h2>Woshe in Autumn</h2>
          <p>Earthy tones, soft petals — a limited seasonal story.</p>
          <a class="btn-line" href="/bouquets" data-link>View Collection</a>
        </div>
      </div>
    </section>`;
}

function royal() {
  return `
    <section id="royal" class="royal-full ltr">
      <div class="royal-media"></div>
      <div class="royal-overlay reveal">
        <span class="eyebrow">Woshe Royal</span>
        <h2>VIP</h2>
        <p>Rare blooms, boxed for exceptional occasions.</p>
      </div>
      <a class="btn-classy royal-btn" href="/bouquets/vip" data-link>View Collection</a>
    </section>`;
}

function occasions() {
  const items = OCCASIONS.map(
    (occ) => `
      <a class="occ occ-${occ.key}" href="${occ.href}" data-link>
        <div class="blur-bg"></div>
        <div class="mark">${icon(occ.icon)}</div>
        <h3>${occ.fa}</h3>
        <p>${occ.en}</p>
      </a>`
  ).join('');

  return `
    <section class="occasions-section wrap">
      <div class="occ-head reveal">
        <span class="eyebrow">For Every Moment</span>
        <h2>مناسبت‌ها</h2>
      </div>
    </section>
    <section class="occasions-wrap wrap">
      <div class="occasions reveal">${items}</div>
    </section>`;
}

function beyond() {
  return `
    <section class="beyond" aria-label="Woshe beyond flowers">
      <div class="panel-bg"></div>
    </section>`;
}

function cacao() {
  return `
    <section id="cacao" class="editorial">
      <div class="wrap">
        <div class="copy reveal">
          <span class="eyebrow">Limited Edition</span>
          <h2>Cacao &amp; Infinity Roses</h2>
          <p>Timeless. Unrepeatable. Made to last forever.</p>
          <a class="btn-line" href="/categories/rose-bag" data-link>View Collection</a>
        </div>
        <div class="panel" role="img" aria-label="Cacao and Infinity Roses"></div>
      </div>
    </section>`;
}

function bestsellers() {
  const slides = PRODUCTS.slice(0, 8).map(bsSlide).join('');
  return `
    <section class="bestsellers wrap">
      <div class="bs-head">
        <h2 class="bs-title">Best Sellers</h2>
        <div class="bs-right">
          <button class="bs-nav bs-prev" type="button" aria-label="قبلی">←</button>
          <button class="bs-nav bs-next" type="button" aria-label="بعدی">→</button>
          <a class="btn-line" href="/bouquets" data-link>View all</a>
        </div>
      </div>
      <div class="bs-carousel">
        <div class="bs-track">${slides}${bsExploreSlide()}</div>
      </div>
    </section>`;
}

function branchesPreview() {
  return `
    <section class="branches-section wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Woshe Galleries</span>
        <h2>شعبه‌های وشه</h2>
      </div>
      <div class="branches">${BRANCHES.map(branchCard).join('')}</div>
    </section>`;
}

function instagram() {
  return `
    <section class="instagram-section wrap">
      <div class="insta-head">
        <span class="eyebrow">The Woshe Journals</span>
        <h2>در اینستاگرام وشه</h2>
      </div>
      <div class="insta-grid">${INSTA.map(instaCell).join('')}</div>
    </section>`;
}

export function render() {
  return [
    hero(),
    paypalStrip(),
    collections(),
    autumn(),
    royal(),
    occasions(),
    beyond(),
    cacao(),
    bestsellers(),
    branchesPreview(),
    instagram()
  ].join('');
}

export function mount() {
  /* ---------- ویدیوی هیرو ---------- */
  const video = document.querySelector('.hero-video');
  if (video) {
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    const src = isMobile ? '/assets/video/hero-m.mp4' : '/assets/video/hero.mp4';
    video.src = src;
    const play = () => {
      const promise = video.play();
      if (promise && promise.catch) promise.catch(() => {});
    };
    video.addEventListener('canplay', play, { once: true });
    play();
  }

  /* ---------- کروسل پرفروش‌ها ---------- */
  const carousel = document.querySelector('.bs-carousel');
  const prev = document.querySelector('.bs-prev');
  const next = document.querySelector('.bs-next');

  if (carousel && prev && next) {
    const step = () => {
      const slide = carousel.querySelector('.bs-slide');
      return slide ? slide.getBoundingClientRect().width + 19 : 320;
    };
    prev.addEventListener('click', () => carousel.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
    next.addEventListener('click', () => carousel.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  }

  /* ---------- دکمه «ثبت انتخاب» ---------- */
  document.querySelectorAll('[data-buy]').forEach((el) => {
    const buy = (event) => {
      event.preventDefault();
      event.stopPropagation();
      addToCart(el.dataset.buy);
      toast('محصول به انتخاب‌های شما اضافه شد.');
      openCart();
    };
    el.addEventListener('click', buy);
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') buy(event);
    });
  });

  /* ---------- لینک اسکرول هیرو ---------- */
  const scrollLink = document.querySelector('.hero-scroll');
  if (scrollLink) {
    scrollLink.addEventListener('click', (event) => {
      const target = document.getElementById('collections');
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

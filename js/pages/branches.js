/* =========================================================
   شعب وشه — فهرست و صفحه جزئیات
   ========================================================= */
import { BRANCHES } from '../data.js';
import { branchCard } from '../components/product-card.js';
import { escapeHtml } from '../components/ui.js';

export function title(params) {
  if (params?.slug) {
    const branch = BRANCHES.find((b) => b.slug === params.slug);
    return branch ? `${branch.name} | استودیو گل وشه` : 'شعبه پیدا نشد | وشه';
  }
  return 'استودیو گل وشه - وشه استور | شعبه‌های وشه';
}

function routes(coords) {
  const { lat, lng } = coords;
  return `
    <a class="ct-map" href="http://maps.google.com/maps?daddr=${lat},${lng}" target="_blank" rel="noopener">
      <span class="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span>
      <span class="ct-map-t">گوگل‌مپ</span>
    </a>
    <a class="ct-map" href="https://waze.com/ul?ll=${lat},${lng}&navigate=yes" target="_blank" rel="noopener">
      <span class="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span>
      <span class="ct-map-t">ویز</span>
    </a>
    <a class="ct-map" href="https://balad.ir/directions/driving?destination=${lng},${lat}" target="_blank" rel="noopener">
      <span class="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span>
      <span class="ct-map-t">بلد</span>
    </a>
    <a class="ct-map" href="https://neshan.org/maps/routing/car/destination/${lat},${lng}" target="_blank" rel="noopener">
      <span class="ct-pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-5.6-6.2-11a6.2 6.2 0 0 1 12.4 0c0 5.4-6.2 11-6.2 11z"/><circle cx="12" cy="10.2" r="2.2"/></svg></span>
      <span class="ct-map-t">نشان</span>
    </a>`;
}

function branchDetail(branch) {
  const journalIndex = branch.journal
    .map((section, i) => `<a href="#j${i + 1}"><i>${String(i + 1).padStart(2, '0')}</i>${escapeHtml(section.title.split('|')[0].trim())}</a>`)
    .join('');

  const journalBody = branch.journal
    .map(
      (section, i) => `
      <article class="j-ch reveal" id="j${i + 1}">
        <span class="j-no">${String(i + 1).padStart(2, '0')}</span>
        <h2>${escapeHtml(section.title)}</h2>
        <p>${escapeHtml(section.body)}</p>
        ${
          section.care
            ? `<ul class="j-care">${section.care
                .map(
                  (item, idx) =>
                    `<li><i>${['I', 'II', 'III', 'IV'][idx] || idx + 1}</i><span>${escapeHtml(item)}</span></li>`
                )
                .join('')}</ul>`
            : ''
        }
      </article>`
    )
    .join('');

  const { lat, lng } = branch.coords;

  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">Woshe Galleries</span>
        <h1 class="reveal in">${escapeHtml(branch.h1)}</h1>
        <span class="c-hero-latin reveal in">${escapeHtml(branch.latin)}</span>
        <span class="c-rule reveal in"></span>
      </div>
    </section>

    <section class="wrap fr-intro">
      <p class="c-lead reveal">${escapeHtml(branch.intro)}</p>
    </section>

    <section class="wrap fr-visit">
      <div class="fr-info reveal">
        <span class="eyebrow">Visit The Gallery</span>
        <h2>بازدید از شعبه</h2>
        <ul class="ct-lines fr-lines">
          <li><span>آدرس دقیق :</span><b>${escapeHtml(branch.address)}</b></li>
          <li><span>ساعات کاری :</span><b>${escapeHtml(branch.hours)}</b></li>
          <li><span>دسترسی ویژه :</span><b>${escapeHtml(branch.feature)}</b></li>
        </ul>
        <span class="fr-route-h">مسیریابی با</span>
        <div class="fr-route">${routes(branch.coords)}</div>
      </div>
      <div class="fr-map reveal">
        <div class="fr-ph fr-ph--map">
          <iframe
            title="نقشه ${escapeHtml(branch.name)}"
            src="https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.006}%2C${lat - 0.004}%2C${lng + 0.006}%2C${lat + 0.004}&layer=mapnik&marker=${lat}%2C${lng}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>

    <section class="wrap fr-gallery">
      <div class="fr-ph fr-ph--tall fr-img reveal" style="background-image:url('${branch.gallery[0]}')" role="img" aria-label="ویترین شعبه"></div>
      <div class="fr-ph fr-ph--side fr-img reveal" style="background-image:url('${branch.gallery[1]}')" role="img" aria-label="فضای داخلی شعبه"></div>
    </section>

    <section class="c-journal">
      <div class="wrap">
        <div class="j-head reveal">
          <span class="eyebrow">The ${branch.short} Gallery</span>
          <h2 class="j-head-title">درباره‌ی ${escapeHtml(branch.name)}</h2>
        </div>
        <div class="j-layout">
          <nav class="j-index" aria-label="فهرست">${journalIndex}</nav>
          <div class="j-body">${journalBody}</div>
        </div>
      </div>
    </section>`;
}

export function render(params) {
  if (params?.slug) {
    const branch = BRANCHES.find((b) => b.slug === params.slug);
    if (!branch) {
      return `
        <section class="notfound">
          <span class="eyebrow">Gallery</span>
          <h1>این شعبه پیدا نشد</h1>
          <p>فهرست شعبه‌های وشه را ببینید و شعبه موردنظر را انتخاب کنید.</p>
          <a class="c-link" href="/branches" data-link>فهرست شعب</a>
        </section>`;
    }
    return branchDetail(branch);
  }

  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">Woshe Galleries</span>
        <h1 class="reveal in">شعب وشه</h1>
        <span class="c-rule reveal in"></span>
      </div>
    </section>
    <section class="wrap sp-branches">
      <div class="branches">${BRANCHES.map(branchCard).join('')}</div>
    </section>`;
}

export function mount(params) {
  if (!params?.slug) return;

  /* اسکرول‌اسپای فهرست ژورنال */
  const links = Array.from(document.querySelectorAll('.j-index a'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!links.length || !sections.length) return;

  const onScroll = () => {
    let active = sections[0].id;
    const offset = window.innerHeight * 0.32;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= offset) active = section.id;
    });
    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${active}`);
    });
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState({}, '', `${window.location.pathname}${link.getAttribute('href')}`);
    });
  });
}

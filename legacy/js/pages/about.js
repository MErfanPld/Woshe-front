/* =========================================================
   درباره ما
   ========================================================= */
import { BRANCHES, SITE } from '../data.js';
import { escapeHtml } from '../components/ui.js';

export function title() {
  return 'درباره ما | استودیو گل وشه';
}

export function render() {
  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">About Woshe</span>
        <h1 class="reveal in">دربارهٔ استودیو گل وشه</h1>
        <span class="c-rule reveal in"></span>
        <p class="c-lead reveal in">
          استودیو گل وشه با تمرکز بر انتخاب گل فصل، پالت رنگی و چیدمان متناسب با سبک طراحی،
          تجربه‌ای منسجم از سفارش گل را فراهم می‌کند. سه شعبه در شمال تهران با شوروم و کالکشن‌های اختصاصی فعال هستند.
        </p>
      </div>
    </section>
    <section class="wrap" style="padding-bottom:8rem">
      <div class="acc-section">
        <h2>شعبه‌ها</h2>
        <div class="branches" style="margin-top:2rem">${BRANCHES.map((b) => `<a class="branch" href="/branches/${b.slug}" data-link><div class="frame" style="background-image:url('${b.image}')"></div><p>${escapeHtml(b.name)}</p></a>`).join('')}</div>
      </div>
      <div class="acc-section">
        <h2>تماس</h2>
        <p>ایمیل: <a href="mailto:${SITE.emails[0]}">${SITE.emails[0]}</a></p>
        <p>تلفن: <a href="tel:${SITE.phones[0].tel}" dir="ltr">${SITE.phones[0].display}</a></p>
      </div>
    </section>`;
}

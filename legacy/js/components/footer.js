/* =========================================================
   فوتر سایت
   ========================================================= */
import { BRANCHES, FOOTER_GROUPS, SITE } from '../data.js';

export function footerHtml() {
  const contacts = BRANCHES.map(
    (b) => `<dt>استور ${b.short} :</dt><dd>${b.address}</dd>`
  ).join('');

  const phones = SITE.phones
    .map(
      (p) =>
        `<dt>${p.label} :</dt><dd><a href="tel:${p.tel}" dir="ltr">${p.display}</a></dd>`
    )
    .join('');

  const groups = FOOTER_GROUPS.map(
    (group) => `
      <div class="fcol foot-col">
        <h4>${group.title}</h4>
        ${group.links
          .map((l) => `<a href="${l.href}" data-link>${l.label}</a>`)
          .join('')}
      </div>`
  ).join('');

  return `
    <footer class="site-footer">
      <div class="wrap">
        <a class="wordmark" href="/" data-link>WOSHE</a>
        <div class="foot-grid">
          <div class="fcol fcontact">
            <h4>تماس با استور وشه</h4>
            <dl>
              ${contacts}
              ${phones}
              <dt>ایمیل :</dt><dd><a href="mailto:${SITE.emails[0]}" dir="ltr">${SITE.emails[0]}</a></dd>
              <dt>سفارش از خارج از کشور :</dt><dd><a href="${SITE.whatsapp}" target="_blank" rel="noopener" dir="ltr">WhatsApp</a></dd>
            </dl>
          </div>
          ${groups}
          <div class="fcol fbadge">
            <h4>نماد اعتماد</h4>
            <p style="font-size:.74rem;line-height:2">استودیو گل وشه دارای نماد اعتماد الکترونیکی است.</p>
          </div>
        </div>
        <hr class="hairline" />
        <div class="foot-bottom">
          <span>تمامی حقوق سایت متعلق است به استودیو گل وشه.</span>
          <div>بازسازی فرانت‌اند برای اهداف نمایشی</div>
        </div>
      </div>
    </footer>`;
}

export function mountFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;
  host.innerHTML = footerHtml();
}

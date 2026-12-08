/* =========================================================
   تماس با ما
   ========================================================= */
import { SITE, BRANCHES } from '../data.js';
import { escapeHtml } from '../components/ui.js';

export function title() {
  return 'تماس با ما | استودیو گل وشه';
}

export function render() {
  return `
    <section class="c-hero">
      <div class="wrap c-hero-in">
        <span class="eyebrow reveal in">Contact</span>
        <h1 class="reveal in">تماس با استودیو گل وشه</h1>
        <span class="c-rule reveal in"></span>
      </div>
    </section>
    <section class="wrap" style="padding-bottom:8rem">
      <div class="acc-section">
        <h2>اطلاعات تماس</h2>
        <p>ایمیل: <a href="mailto:${SITE.emails[0]}">${SITE.emails[0]}</a></p>
        ${SITE.phones.map((p) => `<p>${escapeHtml(p.label)}: <a href="tel:${p.tel}" dir="ltr">${p.display}</a></p>`).join('')}
        <p>واتساپ: <a href="${SITE.whatsapp}" target="_blank" rel="noopener">ارتباط از طریق WhatsApp</a></p>
      </div>
      <div class="acc-section">
        <h2>شعبه‌ها</h2>
        ${BRANCHES.map((b) => `<p><b>${escapeHtml(b.name)}</b> — ${escapeHtml(b.address)} — ${escapeHtml(b.hours)}</p>`).join('')}
      </div>
      <div class="acc-section">
        <h2>ارسال پیام (نمایشی)</h2>
        <form class="acc-form" id="contact-form">
          <div class="field"><label>نام</label><input name="name" /></div>
          <div class="field field-ltr"><label>شماره موبایل</label><input name="mobile" /></div>
          <div class="field"><label>پیام</label><textarea name="message"></textarea></div>
          <button type="submit" class="form-btn" style="max-width:16rem">ارسال</button>
        </form>
      </div>
    </section>`;
}

export function mount() {
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    import('../components/ui.js').then(({ toast }) => toast('پیام شما (نمایشی) ثبت شد.'));
  });
}

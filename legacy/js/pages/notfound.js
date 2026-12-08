/* =========================================================
   صفحه ۴۰۴
   ========================================================= */
export function title() {
  return 'صفحه پیدا نشد | استودیو گل وشه';
}

export function render() {
  return `
    <section class="notfound">
      <span class="eyebrow">404 — NOT FOUND</span>
      <h1>این صفحه پیدا نشد</h1>
      <p>ممکن است نشانی تغییر کرده باشد. از صفحه اصلی یا کالکشن‌ها ادامه دهید.</p>
      <a class="c-link" href="/" data-link>بازگشت به صفحه اصلی</a>
    </section>`;
}

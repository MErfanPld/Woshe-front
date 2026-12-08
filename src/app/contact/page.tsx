'use client';
import { useState } from 'react';
import { SITE, BRANCHES } from '@/data/data';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">Contact</span>
          <h1 className="reveal in">تماس با استودیو گل وشه</h1>
          <span className="c-rule reveal in"></span>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: '8rem' }}>
        <div className="acc-section">
          <h2>اطلاعات تماس</h2>
          <p>ایمیل: <a href={`mailto:${SITE.emails[0]}`}>{SITE.emails[0]}</a></p>
          {SITE.phones.map((p: any) => <p key={p.tel}>{p.label}: <a href={`tel:${p.tel}`} dir="ltr">{p.display}</a></p>)}
          <p>واتساپ: <a href={SITE.whatsapp} target="_blank" rel="noopener">ارتباط از طریق WhatsApp</a></p>
        </div>
        <div className="acc-section">
          <h2>شعبه‌ها</h2>
          {BRANCHES.map((b: any) => <p key={b.slug}><b>{b.name}</b> — {b.address} — {b.hours}</p>)}
        </div>
        <div className="acc-section">
          <h2>ارسال پیام (نمایشی)</h2>
          <form className="acc-form" onSubmit={(e) => { e.preventDefault(); setSent(true); alert('پیام شما (نمایشی) ثبت شد.'); }}>
            <div className="field"><label>نام</label><input name="name" /></div>
            <div className="field field-ltr"><label>شماره موبایل</label><input name="mobile" /></div>
            <div className="field"><label>پیام</label><textarea name="message"></textarea></div>
            <button type="submit" className="form-btn" style={{ maxWidth: '16rem' }}>ارسال</button>
          </form>
        </div>
      </section>
    </>
  );
}

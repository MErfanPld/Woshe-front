'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useState } from 'react';
import { PRODUCTS } from '@/data/data';
import { useCartStore } from '@/stores/cartStore';

function money(v: number) {
  return new Intl.NumberFormat('fa-IR').format(v).replace(/٬/g, ',');
}

function faNum(value: number) {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export default function ProductPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const product = PRODUCTS.find((p: any) => p.slug === slug);
  if (!product) return notFound();

  const add = useCartStore((s) => s.add);
  const [selectedOption, setSelectedOption] = useState(product.options[0]);
  const [note, setNote] = useState('');
  const [lightbox, setLightbox] = useState(false);

  const related = PRODUCTS.filter((p: any) => p.slug !== product.slug).slice(0, 5);

  const buy = () => {
    add(product.slug, 1, selectedOption);
    alert('محصول به سبد خرید اضافه شد.');
  };

  return (
    <>
      <nav className="wrap sp-crumb" aria-label="مسیر صفحه">
        <Link href="/">وشه</Link><span>/</span>
        <Link href="/bouquets">دسته گل</Link><span>/</span>
        <span>{product.name}</span>
      </nav>

      <section className="wrap sp-main">
        <div className="sp-gallery">
          <div className="sp-thumbs">
            <div className="sp-thumb active" style={{ backgroundImage: `url('${product.image}')` }} role="img" aria-label="تصویر محصول"></div>
          </div>
          <div className="sp-stage">
            <img id="sp-zoom" src={product.large} alt={product.name} width={1000} height={1500} onClick={() => setLightbox(true)} style={{ cursor: 'zoom-in' }} />
          </div>
        </div>

        <aside className="sp-info">
          <span className="eyebrow">{product.eyebrow}</span>
          <h1 className="sp-name">{product.name}</h1>
          <span className="sp-sku">SKU {product.sku}</span>

          <span className="sp-price">
            <span className="sp-amount">{money(product.price)} <small>تومان</small></span>
          </span>

          <span className="sp-rule"></span>

          <p className="sp-desc">{product.desc}</p>

          <div className="sp-opt">
            <div className="sp-opt-head"><span>اندازه</span><b id="sp-opt-label">{selectedOption}</b></div>
            <div className="sp-chips" id="sp-options">
              {product.options.map((opt: string, i: number) => (
                <button type="button" key={i} className={`sp-chip ${i === 0 && selectedOption === product.options[0] ? 'active' : ''} ${selectedOption === opt ? 'active' : ''}`} data-option={opt} onClick={() => setSelectedOption(opt)}>{opt}</button>
              ))}
            </div>
          </div>

          <label className="sp-note">
            <span className="sp-note-head">
              <span>یادداشت سفارش</span>
              <i className="sp-count"><span id="sp-note-count">{faNum(note.length)}</span> / ۳۰۰</i>
            </span>
            <textarea id="sp-note" maxLength={300} placeholder="متن کارت، نام گیرنده یا هر نکته‌ای برای این سفارش" value={note} onChange={(e) => setNote(e.target.value)}></textarea>
          </label>

          <div className="sp-actions">
            <button type="button" className="sp-btn sp-btn--buy" id="sp-buy" onClick={buy}>افزودن به سبد خرید</button>
            <a className="sp-btn sp-btn--pp" href="https://api.whatsapp.com/send?phone=+989126267337" target="_blank" rel="noopener">
              سفارش بین‌المللی با <span className="pp-word"><b>Pay</b>Pal</span>
            </a>
          </div>

          <div className="sp-acc">
            <details open>
              <summary>توضیحات محصول <span className="sp-plus" aria-hidden="true"></span></summary>
              <p>{product.short} انتخاب گل‌ها بر اساس فصل، میزان بازشدگی و هماهنگی رنگ انجام می‌شود. برای سفارش‌های اختصاصی، پالت رنگی و ابعاد با کارشناسان وشه هماهنگ می‌شود.</p>
            </details>
            <details>
              <summary>نگهداری و طراوت <span className="sp-plus" aria-hidden="true"></span></summary>
              <ul className="sp-care">
                <li>آب گلدان را روزانه تعویض کنید.</li>
                <li>گل را از تابش مستقیم آفتاب و باد کولر دور نگه دارید.</li>
                <li>برش ساقه با زاویه، جذب آب را بهتر می‌کند.</li>
              </ul>
            </details>
            <details>
              <summary>ارسال و تحویل <span className="sp-plus" aria-hidden="true"></span></summary>
              <p>ارسال در تهران توسط ناوگان اختصاصی وشه انجام می‌شود. بازه زمانی تحویل بر اساس منطقه و نوع محصول هماهنگ می‌گردد.</p>
            </details>
            <details>
              <summary>تماس با استودیو <span className="sp-plus" aria-hidden="true"></span></summary>
              <dl className="sp-contact">
                <dt>اپراتور فروش ۱</dt><dd><a href="tel:09126489915" dir="ltr">09126489915</a></dd>
                <dt>اپراتور فروش ۲</dt><dd><a href="tel:09338630599" dir="ltr">09338630599</a></dd>
                <dt>ایمیل</dt><dd><a href="mailto:contact@woshe.co" dir="ltr">contact@woshe.co</a></dd>
              </dl>
            </details>
          </div>
        </aside>
      </section>

      <section className="wrap sp-related">
        <div className="sp-sec-head">
          <span className="eyebrow">You may also like</span>
          <h2>محصولات مرتبط</h2>
        </div>
        <div className="p-grid">
          {related.map((p: any) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="p-card reveal">
              <div className="p-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
              <span className="p-name">{p.name}</span>
              <span className="p-meta">
                <span className="p-price">{money(p.price)} <small>تومان</small></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className="sp-lb is-open" role="dialog" aria-modal="true" aria-label="نمایش تصویر" onClick={() => setLightbox(false)}>
          <button type="button" id="sp-lb-close" aria-label="بستن" onClick={() => setLightbox(false)}>✕</button>
          <img className="sp-lb-img" src={product.large} alt={product.name} />
        </div>
      )}
    </>
  );
}

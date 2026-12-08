import Link from 'next/link';
import { CATEGORIES, OCCASIONS } from '@/data/data';

export default function CategoriesPage() {
  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">The Woshe Collections</span>
          <h1 className="reveal in">کالکشن‌ها</h1>
          <span className="c-hero-latin reveal in">Collections</span>
          <span className="c-rule reveal in"></span>
          <p className="c-lead reveal in">
            مجموعه‌های وشه بر پایه انتخاب گل فصل، پالت رنگی و سبک طراحی شکل می‌گیرند. هر کالکشن برای
            مناسبت و حس متفاوتی طراحی شده است.
          </p>
        </div>
      </section>

      <section className="wrap cats-page">
        <div className="cat-list">
          {CATEGORIES.map((cat: any) => (
            <Link key={cat.slug} href={cat.href} className="cat-row reveal">
              <div className="cr-media"><img src={cat.image} alt={cat.fa} loading="lazy" /></div>
              <div className="cr-body">
                <span className="eyebrow">{cat.en}</span>
                <h2>{cat.fa}</h2>
                <p>{cat.desc}</p>
              </div>
              <span className="cr-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M19 12H5m6-6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap cat-occasions">
        <div className="section-head">
          <span className="eyebrow">For Every Moment</span>
          <h2>مناسبت‌ها</h2>
        </div>
        <div className="cat-occ-grid">
          {OCCASIONS.map((o: any) => (
            <Link key={o.key} href={o.href} className="cat-occ">
              <h3>{o.fa}</h3>
              <span>{o.en}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

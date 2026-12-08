import Link from 'next/link';
import { JOURNAL } from '@/data/data';

export default function JournalPage() {
  return (
    <>
      <section className="c-hero">
        <div className="wrap c-hero-in">
          <span className="eyebrow reveal in">Journal</span>
          <h1 className="reveal in">ژورنال وشه</h1>
          <span className="c-rule reveal in"></span>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: '8rem' }}>
        <div className="p-grid">
          {JOURNAL.map((j: any) => (
            <Link key={j.slug} href={`/journal/${j.slug}`} className="p-card reveal">
              <div className="p-media"><img src={j.image} alt={j.title} loading="lazy" /></div>
              <span className="p-name">{j.title}</span>
              <span className="p-meta"><span className="p-price" style={{ fontSize: '.78rem' }}>{j.excerpt}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
